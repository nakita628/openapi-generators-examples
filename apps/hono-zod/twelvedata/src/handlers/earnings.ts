import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TypeEnumSchema, FormatEnumSchema, PeriodEarningsEnumSchema } from '../components'

export const earningsHandler = new Hono().get(
  '/earnings',
  sValidator(
    'query',
    z.object({
      symbol: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      cusip: z.string().exactOptional(),
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      country: z.string().exactOptional(),
      type: TypeEnumSchema.exactOptional(),
      period: PeriodEarningsEnumSchema.exactOptional(),
      outputsize: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
      format: FormatEnumSchema.exactOptional(),
      delimiter: z.string().default(';').exactOptional(),
      start_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
      dp: z.coerce.bigint().pipe(z.int64()).default(2n).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
