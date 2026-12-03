import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const applicationHandler = new Hono()
  .get(
    '/application/:appId/environment',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    tbValidator('query', Type.Object({ token: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/application/:appId/environment',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    tbValidator('query', Type.Object({ token: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
