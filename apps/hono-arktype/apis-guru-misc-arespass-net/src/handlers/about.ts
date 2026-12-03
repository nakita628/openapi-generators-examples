import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const aboutHandler = new Hono().get(
  '/about',
  sValidator('query', type({ 'outputFormat?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
