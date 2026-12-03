import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { FormatEnumSchema } from '../components'

export const cryptocurrenciesHandler = new Hono().get(
  '/cryptocurrencies',
  sValidator(
    'query',
    v.object({
      symbol: v.optional(v.string()),
      exchange: v.optional(v.string()),
      currency_base: v.optional(v.string()),
      currency_quote: v.optional(v.string()),
      format: v.optional(FormatEnumSchema),
      delimiter: v.optional(v.string(), ';'),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        '1',
      ),
      outputsize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
