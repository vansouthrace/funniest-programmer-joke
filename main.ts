import { mkdirSync, writeFileSync } from "node:fs";

// One line of programmer comedy: a deploy, a rollback, and the intern.
const JOKE =
  "The deploy failed at 2 a.m. The rollback failed at 2:01. The postmortem blamed the intern. I am the intern.";

mkdirSync("/output", { recursive: true });

// The gate requires 1-140 characters of UTF-8 text, not only whitespace.
if (JOKE.length < 1 || JOKE.length > 140 || JOKE.trim().length === 0) {
  throw new Error(`Joke must be 1-140 characters, got ${JOKE.length}.`);
}

writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(`Wrote ${JOKE.length}-character joke to /output/entry.txt`);
