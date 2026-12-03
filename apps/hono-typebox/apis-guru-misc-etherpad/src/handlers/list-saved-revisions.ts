import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const listSavedRevisionsHandler = new Hono()
  .get(
    '/listSavedRevisions',
    tbValidator('query', Type.Object({ padID: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/listSavedRevisions',
    tbValidator('query', Type.Object({ padID: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
