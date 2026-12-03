import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getfullnamematchHandler = new Hono().get(
  '/getfullnamematch',
  sValidator('query', type({ license: 'string', fullname: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
