import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const listPadsOfAuthorHandler = new Hono()
  .get(
    '/listPadsOfAuthor',
    tbValidator('query', Type.Object({ authorID: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/listPadsOfAuthor',
    tbValidator('query', Type.Object({ authorID: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
