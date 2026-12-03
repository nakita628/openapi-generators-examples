import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const attributeAssignSetJsonHandler = new Hono().post(
  '/attribute.assign.set.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String,
        group_id: Schema.optionalKey(Schema.String),
        attribute_set_id: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
