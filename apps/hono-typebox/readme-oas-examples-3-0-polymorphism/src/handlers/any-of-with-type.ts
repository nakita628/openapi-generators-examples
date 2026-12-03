import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const anyOfWithTypeHandler = new Hono().post(
  '/any-of-with-type',
  tbValidator(
    'json',
    Type.Object({ event: Type.Optional(Type.Union([Type.String(), Type.String()])) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
