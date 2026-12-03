import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const validateEntityHandler = new Hono().post(
  '/validate-entity',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        location: Schema.String,
        entity: Schema.Record(Schema.String, Schema.Unknown),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
