import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const customerGroupAddJsonHandler = new Hono().post(
  '/customer.group.add.json',
  sValidator('query', type({ name: 'string', 'store_id?': 'string', 'stores_ids?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
