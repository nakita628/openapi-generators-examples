import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FormatMoneyMarketFundsListEnumSchema } from '../components'

export const moneyMarketFundsHandler = new Hono()
  .get(
    '/money_market_funds/list',
    sValidator(
      'query',
      z.object({
        symbol: z.string().exactOptional(),
        format: FormatMoneyMarketFundsListEnumSchema.exactOptional(),
        delimiter: z.string().default(';').exactOptional(),
        page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
        outputsize: z.coerce.bigint().pipe(z.int64()).default(100n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/money_market_funds/world',
    sValidator(
      'query',
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
