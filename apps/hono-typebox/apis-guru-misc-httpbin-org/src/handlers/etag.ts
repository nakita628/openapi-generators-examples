import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const etagHandler = new Hono().get(
  '/etag/:etag',
  tbValidator('param', Type.Object({ etag: Type.String() })),
  tbValidator(
    'header',
    Type.Object({
      'if-none-match': Type.Optional(Type.String()),
      'if-match': Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
