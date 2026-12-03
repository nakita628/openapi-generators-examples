import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const publicHandler = new Hono().get(
  '/public/history',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        q: Schema.optionalKey(Schema.String),
        from: Schema.optionalKey(Schema.String),
        to: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
