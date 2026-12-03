import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const resetPasswordHandler = new Hono()
  .post('/reset-password/request', (c) => { throw new Error('Not implemented') })
  .post(
    '/reset-password',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
          passwordConfirmation: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
