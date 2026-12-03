import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const autocompletesHandler = new Hono().get(
  '/autocompletes',
  sValidator('query', type({ 'query?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
