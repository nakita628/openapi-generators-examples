import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const changepasswordHandler = new Hono().post(
  '/changepassword',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ forgotten_password_token: Schema.String, password: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
