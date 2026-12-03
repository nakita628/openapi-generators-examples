import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { IntervalEnumSchema, TypeEnumSchema, FormatEnumSchema } from '../components'

export const quoteHandler = new Hono().get(
  '/quote',
  sValidator(
    'query',
    z.object({
      symbol: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      cusip: z.string().exactOptional(),
      interval: IntervalEnumSchema.exactOptional(),
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      country: z.string().exactOptional(),
      volume_time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
      type: TypeEnumSchema.exactOptional(),
      format: FormatEnumSchema.exactOptional(),
      delimiter: z.string().default(';').exactOptional(),
      prepost: z.stringbool().default(false).exactOptional(),
      eod: z.stringbool().default(false).exactOptional(),
      rolling_period: z.coerce.bigint().pipe(z.int64()).default(24n).exactOptional(),
      dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
      timezone: z.string().default('Exchange').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
