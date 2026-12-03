import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const cloudCostHandler = new Hono().get(
  '/cloudCost',
  sValidator('query', type({ window: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
