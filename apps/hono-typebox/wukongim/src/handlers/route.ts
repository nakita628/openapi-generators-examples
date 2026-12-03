import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const routeHandler = new Hono()
  .get(
    '/route',
    tbValidator(
      'query',
      Type.Object({
        intranet: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)], { default: 0 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/route/batch',
    tbValidator(
      'query',
      Type.Object({
        intranet: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)], { default: 0 })),
      }),
    ),
    tbValidator('json', Type.Array(Type.String(), { examples: [['user1', 'user2', 'user3']] })),
    (c) => { throw new Error('Not implemented') },
  )
