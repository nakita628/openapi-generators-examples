import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TokenRequestSchema, SignedTokenRequestSchema } from '../components'

export const keysHandler = new Hono().post(
  '/keys/:keyName/requestToken',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ keyName: Schema.String }))),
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
  sValidator(
    'json',
    Schema.toStandardSchemaV1(Schema.Union([TokenRequestSchema, SignedTokenRequestSchema])),
  ),
  (c) => { throw new Error('Not implemented') },
)
