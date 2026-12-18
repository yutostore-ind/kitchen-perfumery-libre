import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Kitchen Perfumery: An Inspired-by Libre Recipe
// Libre at Home: one small 10 ml bottle, lavender-led, every amount in
// grams a beginner can weigh on a kitchen scale.
const entry = [
  "Libre at Home, one 10 ml bottle.",
  "Top: mandarin 0.3 g, blackcurrant 0.1 g, petitgrain 0.2 g.",
  "Heart: lavender 0.6 g, orange blossom 0.3 g, jasmine 0.2 g.",
  "Base: musk 0.2 g, vanilla 0.1 g, cedar 0.1 g, ambergris 0.1 g.",
  "Weigh everything into the bottle, add 7.8 g perfumer's alcohol, cap and shake 30 seconds. Rest 7 days in a dark drawer, shaking once a day; the lavender softens and the vanilla warms.",
  "Patch-test one drop inside your elbow, wait 24 hours, and only wear it if there is no itch or redness.",
].join("\n");

const MAX_ENTRY_CHARS = 800;

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be empty or only whitespace");
  }
  if (text.length < 1 || text.length > MAX_ENTRY_CHARS) {
    throw new Error(`entry must be 1-${MAX_ENTRY_CHARS} characters, got ${text.length}`);
  }
  const notes = [
    "lavender", "mandarin", "blackcurrant", "petitgrain", "orange blossom",
    "jasmine", "musk", "vanilla", "cedar", "ambergris",
  ];
  for (const note of notes) {
    if (!text.includes(note)) {
      throw new Error(`entry must name the ${note} note with its grams`);
    }
  }
  if (!text.includes("Patch-test")) {
    throw new Error("entry must carry a clear patch-test safety note");
  }
}

validate(entry);

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
console.log(`wrote ${entry.length} characters to ${outputPath}`);
