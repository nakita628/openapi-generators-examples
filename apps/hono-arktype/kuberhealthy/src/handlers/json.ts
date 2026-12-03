import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const jsonHandler = new Hono().get(
  '/json',
  sValidator('query', type({ 'namespace?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
