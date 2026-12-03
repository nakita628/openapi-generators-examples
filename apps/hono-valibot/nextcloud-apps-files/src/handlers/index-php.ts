import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const indexPhpHandler = new Hono().get(
  '/index.php/apps/files/api/v1/thumbnail/:x/:y/:file',
  sValidator(
    'param',
    v.object({
      x: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      y: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      file: v.pipe(v.string(), v.regex(/^.+$/)),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
