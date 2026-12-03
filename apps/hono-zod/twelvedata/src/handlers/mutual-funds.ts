import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FormatEnumSchema } from '../components'

export const mutualFundsHandler = new Hono()
  .get(
    '/mutual_funds/family',
    sValidator(
      'query',
      z.object({ fund_family: z.string().exactOptional(), country: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mutual_funds/list',
    sValidator(
      'query',
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        cik: z.string().exactOptional(),
        country: z.string().exactOptional(),
        fund_family: z.string().exactOptional(),
        fund_type: z.string().exactOptional(),
        performance_rating: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        risk_rating: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        format: FormatEnumSchema.exactOptional(),
        delimiter: z.string().default(';').exactOptional(),
        dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
        page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
        outputsize: z.coerce.bigint().pipe(z.int64()).default(100n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mutual_funds/type',
    sValidator(
      'query',
      z.object({ fund_type: z.string().exactOptional(), country: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mutual_funds/world',
    sValidator(
      'query',
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        country: z.string().exactOptional(),
        dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mutual_funds/world/composition',
    sValidator(
      'query',
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        country: z.string().exactOptional(),
        dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mutual_funds/world/performance',
    sValidator(
      'query',
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        country: z.string().exactOptional(),
        dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mutual_funds/world/purchase_info',
    sValidator(
      'query',
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        country: z.string().exactOptional(),
        dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mutual_funds/world/ratings',
    sValidator(
      'query',
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        country: z.string().exactOptional(),
        dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mutual_funds/world/risk',
    sValidator(
      'query',
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        country: z.string().exactOptional(),
        dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mutual_funds/world/summary',
    sValidator(
      'query',
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        country: z.string().exactOptional(),
        dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mutual_funds/world/sustainability',
    sValidator(
      'query',
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        country: z.string().exactOptional(),
        dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
