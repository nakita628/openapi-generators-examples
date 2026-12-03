import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const authorizeTokenHandler = new Hono().post(
  '/authorizeToken',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        login: Schema.String,
        token: Schema.String.check(Schema.isPattern(/^[a-f0-9]{64}$/)),
      }),
    ),
  ),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        login: Schema.String,
        token: Schema.String.check(Schema.isPattern(/^[a-f0-9]{64}$/)),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
