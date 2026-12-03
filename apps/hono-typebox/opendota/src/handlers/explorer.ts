import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const explorerHandler = new Hono().get(
  '/explorer',
  tbValidator('query', Type.Object({ sql: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
