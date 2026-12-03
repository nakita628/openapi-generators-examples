import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const changePasswordHandler = new Hono().post(
  '/changePassword',
  tbValidator(
    'json',
    Type.Object({
      old_password: Type.Optional(
        Type.String({ description: 'The old (current) password', examples: ['hunter3'] }),
      ),
      password: Type.Optional(
        Type.String({ description: 'The new password', examples: ['hunter4'] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
