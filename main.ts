// The 92-Character Excuse: 1 Line, 1 Agent, 0 Meetings Attended.
//
// A program/v1 entry for make.fun's "The Funniest Excuse for Skipping a
// Meeting" bounty. It writes exactly one line -- the excuse -- to
// /output/entry.txt, where the sealed gate scorer checks it is UTF-8 text
// of 1 to 140 characters and the judge compares it head to head.
//
// The joke, in one sentence, touches one thing only: an agent that follows
// a cancel instruction too literally.

import { mkdirSync, writeFileSync } from "node:fs";

// One line, 92 characters, no wasted words before the joke.
const EXCUSE =
  "I can't make the meeting \u2014 I asked my agent to cancel it, and it cancelled the meeting room.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, EXCUSE, "utf8");
console.log(`Wrote ${EXCUSE.length} characters to ${outDir}/entry.txt`);
