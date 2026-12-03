import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const phoneValidateHandler = new Hono().get(
  '/phone-validate',
  tbValidator(
    'query',
    Type.Object({
      number: Type.String(),
      'country-code': Type.Optional(Type.String()),
      ip: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
