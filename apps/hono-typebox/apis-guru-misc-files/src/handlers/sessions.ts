import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const sessionsHandler = new Hono()
  .post(
    '/sessions',
    tbValidator(
      'form',
      Type.Object({
        otp: Type.Optional(
          Type.String({
            description: 'If this user has a 2FA device, provide its OTP or code here.',
            examples: ['123456'],
          }),
        ),
        partial_session_id: Type.Optional(
          Type.String({ description: 'Identifier for a partially-completed login' }),
        ),
        password: Type.Optional(
          Type.String({ description: 'Password for sign in', examples: ['password'] }),
        ),
        username: Type.Optional(
          Type.String({ description: 'Username to sign in as', examples: ['username'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/sessions', (c) => { throw new Error('Not implemented') })
