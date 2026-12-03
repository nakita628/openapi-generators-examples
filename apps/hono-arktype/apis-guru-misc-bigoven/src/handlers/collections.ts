import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const collectionsHandler = new Hono().get(
  '/collections',
  sValidator('query', type({ 'test?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
