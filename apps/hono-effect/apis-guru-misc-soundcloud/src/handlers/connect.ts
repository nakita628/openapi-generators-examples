import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const connectHandler = new Hono().get(
  '/connect',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        client_id: Schema.String,
        redirect_uri: Schema.String,
        response_type: Schema.Literals(['code', 'token', 'code_and_token']),
        scope: Schema.String,
        state: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
