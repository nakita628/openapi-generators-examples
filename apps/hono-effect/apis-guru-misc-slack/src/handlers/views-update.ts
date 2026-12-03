import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const viewsUpdateHandler = new Hono().get(
  '/views.update',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        view_id: Schema.optionalKey(Schema.String),
        external_id: Schema.optionalKey(Schema.String),
        view: Schema.optionalKey(Schema.String),
        hash: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
