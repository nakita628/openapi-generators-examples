import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const attributeUnassignSetJsonHandler = new Hono().post(
  '/attribute.unassign.set.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ id: Schema.String, attribute_set_id: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
