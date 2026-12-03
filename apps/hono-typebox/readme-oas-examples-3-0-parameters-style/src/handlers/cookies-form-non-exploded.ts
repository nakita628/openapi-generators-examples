import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const cookiesFormNonExplodedHandler = new Hono().get(
  '/cookies#formNonExploded',
  tbValidator(
    'cookie',
    Type.Object({
      primitive: Type.Optional(Type.String()),
      array: Type.Optional(Type.Array(Type.String())),
      object: Type.Optional(
        Type.Object({
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
