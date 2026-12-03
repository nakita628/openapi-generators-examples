import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const meHandler = new Hono()
  .get('/me', (c) => { throw new Error('Not implemented') })
  .post(
    '/me',
    tbValidator(
      'query',
      Type.Object({
        civility: Type.Optional(Type.String()),
        firstname: Type.Optional(Type.String()),
        lastname: Type.Optional(Type.String()),
        password: Type.Optional(Type.String()),
        email: Type.Optional(Type.String({ format: 'email' })),
        image: Type.Optional(Type.String()),
        metadata: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
