import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const authkeyHandler = new Hono()
  .get(
    '/authkey',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          password: Schema.String,
          otp: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/authkey',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ auth_key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authkey',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          password: Schema.String,
          otp: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authkey',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ auth_key: Schema.String, comments: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
