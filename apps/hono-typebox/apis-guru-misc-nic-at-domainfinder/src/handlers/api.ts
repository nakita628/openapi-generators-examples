import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const apiHandler = new Hono().get(
  '/api/v1/suggest',
  tbValidator('query', Type.Object({ term: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
