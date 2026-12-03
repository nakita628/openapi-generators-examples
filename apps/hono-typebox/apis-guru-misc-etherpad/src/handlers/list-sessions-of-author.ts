import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const listSessionsOfAuthorHandler = new Hono()
  .get(
    '/listSessionsOfAuthor',
    tbValidator('query', Type.Object({ authorID: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/listSessionsOfAuthor',
    tbValidator('query', Type.Object({ authorID: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
