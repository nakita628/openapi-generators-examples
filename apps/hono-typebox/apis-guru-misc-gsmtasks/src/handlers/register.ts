import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { RegistrationSchema } from '../components'

export const registerHandler = new Hono().post(
  '/register/',
  tbValidator(
    'query',
    Type.Object({
      format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
    }),
  ),
  tbValidator('json', RegistrationSchema),
  tbValidator('form', RegistrationSchema),
  (c) => { throw new Error('Not implemented') },
)
