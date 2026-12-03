import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const pricingHandler = new Hono().get(
  '/pricing',
  sValidator('query', type({ 'country?': 'string', 'format?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
