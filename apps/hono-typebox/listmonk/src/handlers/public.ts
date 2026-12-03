import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const publicHandler = new Hono()
  .get('/public/lists', (c) => { throw new Error('Not implemented') })
  .post(
    '/public/subscription',
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String()),
        email: Type.Optional(Type.String()),
        list_uuids: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
