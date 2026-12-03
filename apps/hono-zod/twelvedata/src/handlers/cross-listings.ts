import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const crossListingsHandler = new Hono().get(
  '/cross_listings',
  sValidator(
    'query',
    z.object({
      symbol: z.string(),
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      country: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
