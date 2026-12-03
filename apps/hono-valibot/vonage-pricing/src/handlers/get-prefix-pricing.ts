import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getPrefixPricingHandler = new Hono().get(
  '/get-prefix-pricing/outbound/:type',
  sValidator('param', v.object({ type: v.string() })),
  sValidator(
    'query',
    v.object({ api_key: v.string(), api_secret: v.string(), prefix: v.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
