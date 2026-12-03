import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const aboutHandler = new Hono().get(
  '/about',
  tbValidator('query', Type.Object({ outputFormat: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
