import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const topSearchesHandler = new Hono().get(
  '/top_searches',
  sValidator('query', type({ 'locale?': 'string | null' })),
  (c) => { throw new Error('Not implemented') },
)
