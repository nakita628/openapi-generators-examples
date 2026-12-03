import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const macrosHandler = new Hono().post(
  '/macros/:macroId/run',
  sValidator(
    'param',
    v.object({
      macroId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
