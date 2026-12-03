import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const collectionsHandler = new Hono().get(
  '/collections',
  tbValidator('query', Type.Object({ test: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
