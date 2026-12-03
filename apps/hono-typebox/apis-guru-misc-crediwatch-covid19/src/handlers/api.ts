import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const apiHandler = new Hono()
  .get(
    '/api/v1/status/call',
    tbValidator('query', Type.Object({ query: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/status/sku', tbValidator('query', Type.Object({ query: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/verify/name',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        state: Type.Optional(Type.String()),
        city: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/verify/phone',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        locking_period: Type.Optional(Type.Any({ default: 24 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/verify/sku',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        locking_period: Type.Optional(Type.Any({ default: 24 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
