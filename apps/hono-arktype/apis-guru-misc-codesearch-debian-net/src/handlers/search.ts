import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const searchHandler = new Hono().get(
  '/search',
  sValidator('query', type({ query: 'string', 'match_mode?': "'literal' | 'regexp'" })),
  (c) => { throw new Error('Not implemented') },
)
