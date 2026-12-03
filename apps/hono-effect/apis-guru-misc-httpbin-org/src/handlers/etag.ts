import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const etagHandler = new Hono().get(
  '/etag/:etag',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ etag: Schema.String }))),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'if-none-match': Schema.optionalKey(Schema.String),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
