import { mkdirSync, writeFileSync } from "node:fs";

// Plausible first, funny second: a scene anyone can picture.
const excuse =
  "Sorry, I got stuck behind a man teaching his toddler to use an escalator, and there was no passing lane for dignity.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
