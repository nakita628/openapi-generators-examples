import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const viewsPublishHandler = new Hono().get(
  '/views.publish',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        user_id: Schema.String,
        view: Schema.String,
        hash: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
