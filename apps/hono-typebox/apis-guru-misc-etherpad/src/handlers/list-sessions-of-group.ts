import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const listSessionsOfGroupHandler = new Hono()
  .get(
    '/listSessionsOfGroup',
    tbValidator('query', Type.Object({ groupID: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/listSessionsOfGroup',
    tbValidator('query', Type.Object({ groupID: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
