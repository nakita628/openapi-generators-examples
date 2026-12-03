import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getPrefixPricingHandler = new Hono().get(
  '/get-prefix-pricing/outbound/:type',
  sValidator('param', z.object({ type: z.string() })),
  sValidator(
    'query',
    z.object({ api_key: z.string(), api_secret: z.string(), prefix: z.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
