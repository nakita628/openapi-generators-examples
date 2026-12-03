import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RangeSplitsEnumSchema } from '../components'

export const splitsHandler = new Hono().get(
  '/splits',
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
      range: RangeSplitsEnumSchema.exactOptional(),
      start_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
