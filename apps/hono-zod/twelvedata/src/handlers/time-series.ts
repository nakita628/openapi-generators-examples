import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  IntervalEnumSchema,
  TypeEnumSchema,
  OrderEnumSchema,
  FormatEnumSchema,
  AdjustEnumSchema,
} from '../components'

export const timeSeriesHandler = new Hono()
  .get(
    '/time_series',
    sValidator(
      'query',
      z.object({
        symbol: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        interval: IntervalEnumSchema,
        outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
        exchange: z.string().exactOptional(),
        mic_code: z.string().exactOptional(),
        country: z.string().exactOptional(),
        type: TypeEnumSchema.exactOptional(),
        timezone: z.string().default('Exchange').exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        date: z.string().exactOptional(),
        order: OrderEnumSchema.exactOptional(),
        prepost: z.stringbool().default(false).exactOptional(),
        format: FormatEnumSchema.exactOptional(),
        delimiter: z.string().default(';').exactOptional(),
        dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
        previous_close: z.stringbool().default(false).exactOptional(),
        adjust: AdjustEnumSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/time_series/cross',
    sValidator(
      'query',
      z.object({
        base: z.string(),
        base_type: z.string().exactOptional(),
        base_exchange: z.string().exactOptional(),
        base_mic_code: z.string().exactOptional(),
        quote: z.string(),
        quote_type: z.string().exactOptional(),
        quote_exchange: z.string().exactOptional(),
        quote_mic_code: z.string().exactOptional(),
        interval: IntervalEnumSchema,
        outputsize: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        format: FormatEnumSchema.exactOptional(),
        delimiter: z.string().default(';').exactOptional(),
        prepost: z.stringbool().default(false).exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        adjust: z.stringbool().default(true).exactOptional(),
        dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
        timezone: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
