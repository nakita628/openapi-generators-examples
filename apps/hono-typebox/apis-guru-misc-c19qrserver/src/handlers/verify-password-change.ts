import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const verifyPasswordChangeHandler = new Hono().post(
  '/verifyPasswordChange',
  tbValidator(
    'json',
    Type.Object({
      guid: Type.Optional(
        Type.String({
          description: 'The password reset code',
          examples: ['d5e53b3a-ffc1-4436-b085-04aaed5ec861'],
        }),
      ),
      password: Type.Optional(
        Type.String({ description: 'The new password', examples: ['hunter3'] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
