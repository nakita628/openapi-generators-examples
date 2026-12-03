import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    tbValidator(
      'query',
      Type.Object({
        broadcaster_id: Type.String(),
        user_id: Type.Optional(Type.Array(Type.String())),
        first: Type.Optional(Type.String()),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/user',
    tbValidator('query', Type.Object({ broadcaster_id: Type.String(), user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
