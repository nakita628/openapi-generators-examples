import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const fileHandler = new Hono().get(
  '/file/download/:file_id',
  sValidator(
    'param',
    v.object({
      file_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
