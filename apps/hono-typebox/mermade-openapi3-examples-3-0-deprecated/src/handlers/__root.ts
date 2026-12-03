import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const rootHandler = new Hono().get(
  '/',
  tbValidator('query', Type.Object({ test: Type.Optional(Type.String({ deprecated: true })) })),
  (c) => { throw new Error('Not implemented') },
)
