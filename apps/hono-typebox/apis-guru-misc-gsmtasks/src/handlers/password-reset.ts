import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PasswordResetSchema } from '../components'

export const passwordResetHandler = new Hono().post(
  '/password_reset/',
  tbValidator(
    'query',
    Type.Object({
      format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
    }),
  ),
  tbValidator('json', PasswordResetSchema),
  tbValidator('form', PasswordResetSchema),
  (c) => { throw new Error('Not implemented') },
)
