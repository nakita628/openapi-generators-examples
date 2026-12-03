import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FormatEnumSchema } from '../components'

export const exchangeRateHandler = new Hono().get(
  '/exchange_rate',
  sValidator(
    'query',
    z.object({
      symbol: z.string(),
      date: z.string().exactOptional(),
      format: FormatEnumSchema.exactOptional(),
      delimiter: z.string().default(';').exactOptional(),
      dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
      timezone: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
