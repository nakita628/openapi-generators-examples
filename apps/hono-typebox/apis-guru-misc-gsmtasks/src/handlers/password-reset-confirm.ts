import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PasswordResetConfirmSchema } from '../components'

export const passwordResetConfirmHandler = new Hono().post(
  '/password_reset_confirm/',
  tbValidator(
    'query',
    Type.Object({
      format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
    }),
  ),
  tbValidator('json', PasswordResetConfirmSchema),
  tbValidator('form', PasswordResetConfirmSchema),
  (c) => { throw new Error('Not implemented') },
)
