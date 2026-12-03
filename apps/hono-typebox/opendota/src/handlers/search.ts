import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const searchHandler = new Hono().get(
  '/search',
  tbValidator('query', Type.Object({ q: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
