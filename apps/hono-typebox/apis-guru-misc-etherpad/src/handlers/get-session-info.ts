import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getSessionInfoHandler = new Hono()
  .get(
    '/getSessionInfo',
    tbValidator('query', Type.Object({ sessionID: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getSessionInfo',
    tbValidator('query', Type.Object({ sessionID: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
