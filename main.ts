// Reverse each stdin line by code points; newline kept.
import{readFileSync as r,writeFileSync as w}from"node:fs";
let s=r(0,"utf8"),a=s.split("\n"),e=s.endsWith("\n");
if(e)a.pop();
w(1,a.map(l=>[...l].reverse().join("")).join("\n")+(e?"\n":""));
