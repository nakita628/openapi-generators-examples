import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const indexExistsHandler = new Hono().get(
  '/indexExists',
  tbValidator('query', Type.Object({ indexName: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
