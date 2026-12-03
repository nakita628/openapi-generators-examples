import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { FormatEnumSchema } from '../components'

export const exchangeRateHandler = new Hono().get(
  '/exchange_rate',
  sValidator(
    'query',
    v.object({
      symbol: v.string(),
      date: v.optional(v.string()),
      format: v.optional(FormatEnumSchema),
      delimiter: v.optional(v.string(), ';'),
      dp: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        '5',
      ),
      timezone: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
