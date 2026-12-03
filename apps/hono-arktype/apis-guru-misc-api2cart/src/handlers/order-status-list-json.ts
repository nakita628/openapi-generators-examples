import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const orderStatusListJsonHandler = new Hono().get(
  '/order.status.list.json',
  sValidator('query', type({ 'store_id?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
