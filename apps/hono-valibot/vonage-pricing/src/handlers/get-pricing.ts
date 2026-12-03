import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getPricingHandler = new Hono().get(
  '/get-pricing/outbound/:type',
  sValidator('param', v.object({ type: v.string() })),
  sValidator(
    'query',
    v.object({ api_key: v.string(), api_secret: v.string(), country: v.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
