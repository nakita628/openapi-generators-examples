import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getcompanymatchHandler = new Hono().get(
  '/getcompanymatch',
  sValidator('query', type({ license: 'string', company: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
