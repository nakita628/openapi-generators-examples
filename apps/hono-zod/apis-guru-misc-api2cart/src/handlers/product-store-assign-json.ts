import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const productStoreAssignJsonHandler = new Hono().post(
  '/product.store.assign.json',
  sValidator('query', z.object({ product_id: z.string(), store_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
