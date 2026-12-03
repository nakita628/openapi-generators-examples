import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { IntervalEnumSchema } from '../components'

export const earliestTimestampHandler = new Hono().get(
  '/earliest_timestamp',
  sValidator(
    'query',
    z.object({
      symbol: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      cusip: z.string().exactOptional(),
      interval: IntervalEnumSchema,
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      timezone: z.string().default('Exchange').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
