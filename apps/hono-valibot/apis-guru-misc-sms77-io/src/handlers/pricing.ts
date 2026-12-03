import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const pricingHandler = new Hono().get(
  '/pricing',
  sValidator('query', v.partial(v.object({ country: v.string(), format: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
