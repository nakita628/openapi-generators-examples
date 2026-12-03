import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const usersHandler = new Hono().put(
  '/users/password-reset/:token.json',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.StructWithRest(Schema.Struct({ password: Schema.String, username: Schema.String }), [
        Schema.Record(Schema.String, Schema.Unknown),
      ]).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['password', 'username'].includes(key)),
        ),
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
