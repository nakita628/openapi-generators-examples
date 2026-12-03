import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getPricingHandler = new Hono().get(
  '/get-pricing/outbound/:type',
  sValidator('param', z.object({ type: z.string() })),
  sValidator(
    'query',
    z.object({ api_key: z.string(), api_secret: z.string(), country: z.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
