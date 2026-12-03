import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const productStoreAssignJsonHandler = new Hono().post(
  '/product.store.assign.json',
  sValidator('query', type({ product_id: 'string', store_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
