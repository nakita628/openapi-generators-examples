import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const productStoreAssignJsonHandler = new Hono().post(
  '/product.store.assign.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ product_id: Schema.String, store_id: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
