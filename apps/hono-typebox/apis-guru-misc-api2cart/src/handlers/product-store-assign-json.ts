import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const productStoreAssignJsonHandler = new Hono().post(
  '/product.store.assign.json',
  tbValidator('query', Type.Object({ product_id: Type.String(), store_id: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
