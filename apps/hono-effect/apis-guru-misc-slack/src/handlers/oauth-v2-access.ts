import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const oauthV2AccessHandler = new Hono().get(
  '/oauth.v2.access',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        client_id: Schema.optionalKey(Schema.String),
        client_secret: Schema.optionalKey(Schema.String),
        code: Schema.String,
        redirect_uri: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
