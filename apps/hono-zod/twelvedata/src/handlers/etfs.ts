import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FormatEnumSchema } from '../components'

export const etfsHandler = new Hono()
  .get(
    '/etfs',
    sValidator(
      'query',
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        cik: z.string().exactOptional(),
        exchange: z.string().exactOptional(),
        mic_code: z.string().exactOptional(),
        country: z.string().exactOptional(),
        format: FormatEnumSchema.exactOptional(),
        delimiter: z.string().default(';').exactOptional(),
        show_plan: z.stringbool().default(false).exactOptional(),
        include_delisted: z.stringbool().default(false).exactOptional(),
        page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
        outputsize: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etfs/family',
    sValidator(
      'query',
      z.object({ country: z.string().exactOptional(), fund_family: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etfs/list',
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
        format: FormatEnumSchema.exactOptional(),
        delimiter: z.string().default(';').exactOptional(),
        dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
        page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
        outputsize: z.coerce.bigint().pipe(z.int64()).default(50n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etfs/type',
    sValidator(
      'query',
      z.object({ country: z.string().exactOptional(), fund_type: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etfs/world',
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
    '/etfs/world/composition',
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
    '/etfs/world/performance',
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
    '/etfs/world/risk',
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
    '/etfs/world/summary',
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
