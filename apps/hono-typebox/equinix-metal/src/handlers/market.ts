import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const marketHandler = new Hono()
  .get(
    '/market/spot/prices',
    tbValidator(
      'query',
      Type.Object({ facility: Type.Optional(Type.String()), plan: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/market/spot/prices/history',
    tbValidator(
      'query',
      Type.Object({
        facility: Type.String(),
        plan: Type.String(),
        metro: Type.Optional(Type.String()),
        from: Type.String(),
        until: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/market/spot/prices/metros',
    tbValidator(
      'query',
      Type.Object({ metro: Type.Optional(Type.String()), plan: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
