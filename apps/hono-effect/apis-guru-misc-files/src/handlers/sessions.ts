import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const sessionsHandler = new Hono()
  .post(
    '/sessions',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          otp: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If this user has a 2FA device, provide its OTP or code here.',
              jsonSchemaExamples: ['123456'],
            }),
          ),
          partial_session_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Identifier for a partially-completed login' }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Password for sign in',
              jsonSchemaExamples: ['password'],
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Username to sign in as',
              jsonSchemaExamples: ['username'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/sessions', (c) => { throw new Error('Not implemented') })
