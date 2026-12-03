import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const resourcesJsonHandler = new Hono().get(
  '/resources.json',
  tbValidator('query', Type.Object({ q: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
