import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { FormatMoneyMarketFundsListEnumSchema } from '../components'

export const moneyMarketFundsHandler = new Hono()
  .get(
    '/money_market_funds/list',
    sValidator(
      'query',
      v.object({
        symbol: v.optional(v.string()),
        format: v.optional(FormatMoneyMarketFundsListEnumSchema),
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
          '100',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/money_market_funds/world',
    sValidator(
      'query',
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
