import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const responseHeadersHandler = new Hono()
  .get(
    '/response-headers',
    tbValidator('query', Type.Object({ freeform: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/response-headers',
    tbValidator('query', Type.Object({ freeform: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
