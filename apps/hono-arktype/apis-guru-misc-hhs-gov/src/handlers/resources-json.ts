import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const resourcesJsonHandler = new Hono().get(
  '/resources.json',
  sValidator('query', type({ q: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
