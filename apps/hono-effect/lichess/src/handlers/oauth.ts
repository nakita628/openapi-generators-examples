import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const oauthHandler = new Hono().get(
  '/oauth',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        response_type: Schema.Literal('code'),
        client_id: Schema.String,
        redirect_uri: Schema.String,
        code_challenge_method: Schema.Literal('S256'),
        code_challenge: Schema.String,
        scope: Schema.optionalKey(Schema.String),
        username: Schema.optionalKey(Schema.String),
        state: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
