import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const correctionSearchHandler = new Hono().get(
  '/correction_search',
  sValidator('query', type({ 'query?': 'string', 'locale?': 'string | null' })),
  (c) => { throw new Error('Not implemented') },
)
