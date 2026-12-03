import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const checkCodeHandler = new Hono().post(
  '/checkCode',
  tbValidator(
    'json',
    Type.Object({
      code: Type.Optional(Type.String({ default: '123456' })),
      email: Type.Optional(Type.String({ default: 'test@test.com' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
