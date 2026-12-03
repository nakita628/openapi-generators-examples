import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const authorizeHandler = new Hono().get(
  '/authorize',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        provider: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]+$/)),
        scopes: Schema.String.check(Schema.isPattern(/[^ ]+( +[^ ]+)*/)),
        invite_token: Schema.optionalKey(Schema.String),
        redirect_to: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ),
        code_challenge_method: Schema.optionalKey(Schema.Literals(['plain', 's256'])),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
