import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const sessionHandler = new Hono().post(
  '/session/forgot_password.json',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.StructWithRest(Schema.Struct({ login: Schema.String }), [
        Schema.Record(Schema.String, Schema.Unknown),
      ]).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['login'].includes(key))),
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
