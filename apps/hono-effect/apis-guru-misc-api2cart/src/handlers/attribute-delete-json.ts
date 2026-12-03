import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const attributeDeleteJsonHandler = new Hono().delete(
  '/attribute.delete.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ store_id: Schema.optionalKey(Schema.String), id: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
