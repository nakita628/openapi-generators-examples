import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const createbabelHandler = new Hono().get(
  '/createbabel/:address',
  sValidator('param', v.object({ address: v.string() })),
  sValidator(
    'query',
    v.object({
      tokenId: v.string(),
      ergAmount: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      tokenAmount: v.pipe(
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
