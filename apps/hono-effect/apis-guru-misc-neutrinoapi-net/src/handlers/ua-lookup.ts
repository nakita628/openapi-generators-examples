import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const uaLookupHandler = new Hono().get(
  '/ua-lookup',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        ua: Schema.String,
        'ua-version': Schema.optionalKey(Schema.String),
        'ua-platform': Schema.optionalKey(Schema.String),
        'ua-platform-version': Schema.optionalKey(Schema.String),
        'ua-mobile': Schema.optionalKey(Schema.String),
        'device-model': Schema.optionalKey(Schema.String),
        'device-brand': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
