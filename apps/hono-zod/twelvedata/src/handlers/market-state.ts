import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const marketStateHandler = new Hono().get(
  '/market_state',
  sValidator(
    'query',
    z.object({
      exchange: z.string().exactOptional(),
      code: z.string().exactOptional(),
      country: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
