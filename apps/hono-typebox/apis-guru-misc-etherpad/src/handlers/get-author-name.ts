import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getAuthorNameHandler = new Hono()
  .get(
    '/getAuthorName',
    tbValidator('query', Type.Object({ authorID: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getAuthorName',
    tbValidator('query', Type.Object({ authorID: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
