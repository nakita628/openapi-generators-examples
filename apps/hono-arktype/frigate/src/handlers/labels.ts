import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const labelsHandler = new Hono().get(
  '/labels',
  sValidator('query', type({ 'camera?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
