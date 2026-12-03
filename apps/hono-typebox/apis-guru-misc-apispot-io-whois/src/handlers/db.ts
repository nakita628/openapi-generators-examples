import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const dbHandler = new Hono().get(
  '/db',
  tbValidator('query', Type.Object({ query: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
