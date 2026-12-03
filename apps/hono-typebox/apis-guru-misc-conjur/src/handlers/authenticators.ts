import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const authenticatorsHandler = new Hono().get(
  '/authenticators',
  tbValidator(
    'header',
    Type.Object({
      'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
