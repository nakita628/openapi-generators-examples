import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getfullnameparsedmatchHandler = new Hono().get(
  '/getfullnameparsedmatch',
  sValidator('query', type({ license: 'string', firstname: 'string', lastname: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
