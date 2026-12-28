import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
const pair: Record<string, string> = { ')': '(', ']': '[', '}': '{' };
function verdicts(input: string): string {
  const lines = input.split('\n');
  if (lines.length && lines[lines.length - 1] === '') lines.pop();
  const out: string[] = [];
  for (const line of lines) {
    const st: string[] = [];
    let ok = true;
    for (const ch of line) {
      if (ch === '(' || ch === '[' || ch === '{') st.push(ch);
      else if (pair[ch]) { if (st.pop() !== pair[ch]) { ok = false; break; } }
    }
    out.push(ok && st.length === 0 ? 'true' : 'false');
  }
  return out.join('\n') + (out.length ? '\n' : '');
}
mkdirSync('/output', { recursive: true });
const files = readdirSync('/input').filter((f) => f.endsWith('.in')).sort();
for (const file of files) {
  const result = verdicts(readFileSync(join('/input', file), 'utf8'));
  writeFileSync(join('/output', file.replace(/\.in$/, '.out')), result);
  writeFileSync('/output/output.txt', result);
  writeFileSync('/output/verdicts.txt', result);
}
