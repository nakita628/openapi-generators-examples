import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const customerGroupAddJsonHandler = new Hono().post(
  '/customer.group.add.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        name: Schema.String,
        store_id: Schema.optionalKey(Schema.String),
        stores_ids: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
