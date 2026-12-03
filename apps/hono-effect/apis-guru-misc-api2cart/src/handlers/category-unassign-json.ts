import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const categoryUnassignJsonHandler = new Hono().post(
  '/category.unassign.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        category_id: Schema.String,
        product_id: Schema.String,
        store_id: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
