import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const createGroupIfNotExistsForHandler = new Hono()
  .get(
    '/createGroupIfNotExistsFor',
    tbValidator('query', Type.Object({ groupMapper: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/createGroupIfNotExistsFor',
    tbValidator('query', Type.Object({ groupMapper: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
