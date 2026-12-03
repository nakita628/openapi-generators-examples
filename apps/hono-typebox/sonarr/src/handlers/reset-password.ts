import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const resetPasswordHandler = new Hono()
  .post('/reset-password/request', (c) => { throw new Error('Not implemented') })
  .post(
    '/reset-password',
    tbValidator(
      'form',
      Type.Object({
        token: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
        password: Type.Optional(Type.String()),
        passwordConfirmation: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
