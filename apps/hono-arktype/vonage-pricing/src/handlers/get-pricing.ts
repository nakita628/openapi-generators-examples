import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getPricingHandler = new Hono().get(
  '/get-pricing/outbound/:type',
  sValidator('param', type({ type: 'string' })),
  sValidator('query', type({ api_key: 'string', api_secret: 'string', country: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
