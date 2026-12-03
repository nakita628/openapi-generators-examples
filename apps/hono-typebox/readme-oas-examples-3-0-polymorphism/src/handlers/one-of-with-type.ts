import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const oneOfWithTypeHandler = new Hono().post(
  '/one-of-with-type',
  tbValidator(
    'json',
    Type.Object({
      event: Type.Optional(
        Type.Union([
          Type.Any({ description: 'oneof one' }),
          Type.Any({ description: 'oneof two' }),
        ]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
