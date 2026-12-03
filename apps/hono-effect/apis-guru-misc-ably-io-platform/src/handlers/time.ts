import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const timeHandler = new Hono().get(
  '/time',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
