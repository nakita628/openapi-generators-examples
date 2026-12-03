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

export const kstHandler = new Hono().get(
  '/kst',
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
      roc_period_1: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
      roc_period_2: z.coerce.bigint().pipe(z.int64()).default(15n).exactOptional(),
      roc_period_3: z.coerce.bigint().pipe(z.int64()).default(20n).exactOptional(),
      roc_period_4: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
      sma_period_1: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
      sma_period_2: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
      sma_period_3: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
      sma_period_4: z.coerce.bigint().pipe(z.int64()).default(15n).exactOptional(),
      signal_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
      include_ohlc: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
