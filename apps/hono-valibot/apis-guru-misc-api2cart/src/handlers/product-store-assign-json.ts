import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const productStoreAssignJsonHandler = new Hono().post(
  '/product.store.assign.json',
  sValidator('query', v.object({ product_id: v.string(), store_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
