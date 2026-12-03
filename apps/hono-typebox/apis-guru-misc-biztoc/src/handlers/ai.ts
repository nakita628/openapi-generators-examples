import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const aiHandler = new Hono().get(
  '/ai/news',
  tbValidator('query', Type.Object({ query: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
