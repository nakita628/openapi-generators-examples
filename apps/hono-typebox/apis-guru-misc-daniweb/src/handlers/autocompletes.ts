import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const autocompletesHandler = new Hono().get(
  '/autocompletes',
  tbValidator('query', Type.Object({ query: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
