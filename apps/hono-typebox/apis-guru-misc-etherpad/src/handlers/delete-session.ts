import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const deleteSessionHandler = new Hono()
  .get(
    '/deleteSession',
    tbValidator('query', Type.Object({ sessionID: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deleteSession',
    tbValidator('query', Type.Object({ sessionID: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
