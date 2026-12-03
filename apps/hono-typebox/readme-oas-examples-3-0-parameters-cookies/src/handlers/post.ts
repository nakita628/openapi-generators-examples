import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const postHandler = new Hono().post(
  '/post',
  tbValidator(
    'cookie',
    Type.Object({ foo: Type.Optional(Type.String()), bar: Type.Optional(Type.String()) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
