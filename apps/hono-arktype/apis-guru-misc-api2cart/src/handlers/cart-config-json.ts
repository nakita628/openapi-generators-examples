import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const cartConfigJsonHandler = new Hono().get(
  '/cart.config.json',
  sValidator('query', type({ 'params?': 'string', 'exclude?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
