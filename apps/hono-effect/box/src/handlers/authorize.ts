import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const authorizeHandler = new Hono().get(
  '/authorize',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        response_type: Schema.Literal('code'),
        client_id: Schema.String,
        redirect_uri: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ),
        state: Schema.optionalKey(Schema.String),
        scope: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
