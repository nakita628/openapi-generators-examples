import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PasswordChangeSchema } from '../components'

export const passwordChangeHandler = new Hono().post(
  '/password_change/',
  tbValidator(
    'query',
    Type.Object({
      format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
    }),
  ),
  tbValidator('json', PasswordChangeSchema),
  tbValidator('form', PasswordChangeSchema),
  (c) => { throw new Error('Not implemented') },
)
