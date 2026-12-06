import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

if (process.env.NODE_ENV === "production") {
  throw new Error("Seeding is for development only.");
}

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  // Start clean so you can run this file again safely (development only)
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();

  const soy = await prisma.category.create({
    data: {
      slug: "soy-candles",
      position: 1,
      translations: {
        create: [
          { locale: "en", name: "Soy Candles" },
          { locale: "ar", name: "شموع الصويا" },
        ],
      },
    },
  });

  const gifts = await prisma.category.create({
    data: {
      slug: "gift-sets",
      position: 2,
      translations: {
        create: [
          { locale: "en", name: "Gift Sets" },
          { locale: "ar", name: "مجموعات الهدايا" },
        ],
      },
    },
  });

  const relax = await prisma.category.create({
    data: {
      slug: "relaxing",
      position: 3,
      translations: {
        create: [
          { locale: "en", name: "Relaxing" },
          { locale: "ar", name: "استرخاء" },
        ],
      },
    },
  });

  await prisma.product.create({
    data: {
      slug: "lavender-dream",
      priceAmount: 85000,
      stock: 20,
      weightGrams: 220,
      translations: {
        create: [
          { locale: "en", name: "Lavender Dream", description: "A calming lavender candle hand-poured in soy wax.", scent: "Lavender" },
          { locale: "ar", name: "حلم اللافندر", description: "شمعة لافندر مهدئة مصبوبة يدوياً من شمع الصويا.", scent: "لافندر" },
        ],
      },
      categories: {
        create: [
          { category: { connect: { id: soy.id } } },
          { category: { connect: { id: relax.id } } },
          { category: { connect: { id: gifts.id } } },
        ],
      },
    },
  });

  await prisma.product.create({
    data: {
      slug: "vanilla-glow",
      priceAmount: 95000,
      stock: 15,
      weightGrams: 250,
      translations: {
        create: [
          { locale: "en", name: "Vanilla Glow", description: "Warm, sweet vanilla for cozy evenings.", scent: "Vanilla" },
          { locale: "ar", name: "توهج الفانيلا", description: "فانيلا دافئة وحلوة لأمسيات مريحة.", scent: "فانيلا" },
        ],
      },
      categories: {
        create: [{ category: { connect: { id: soy.id } } }],
      },
    },
  });

  await prisma.product.create({
    data: {
      slug: "cedar-night",
      priceAmount: 120000,
      stock: 10,
      weightGrams: 300,
      translations: {
        create: [
          { locale: "en", name: "Cedar Night", description: "Deep cedarwood with a hint of smoke.", scent: "Cedarwood" },
          { locale: "ar", name: "ليل الأرز", description: "خشب الأرز العميق مع لمسة من الدخان.", scent: "خشب الأرز" },
        ],
      },
      categories: {
        create: [
          { category: { connect: { id: gifts.id } } },
          { category: { connect: { id: relax.id } } },
        ],
      },
    },
  });

  console.log("Seed finished.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());