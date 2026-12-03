import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FormatEnumSchema } from '../components'

export const earningsCalendarHandler = new Hono().get(
  '/earnings_calendar',
  sValidator(
    'query',
    z.object({
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      country: z.string().exactOptional(),
      format: FormatEnumSchema.exactOptional(),
      delimiter: z.string().default(';').exactOptional(),
      start_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
      dp: z.coerce.bigint().pipe(z.int64()).default(2n).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
