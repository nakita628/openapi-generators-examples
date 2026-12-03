import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const convertHandler = new Hono().get(
  '/convert',
  sValidator('query', type({ 'from-value': 'string', 'from-type': 'string', 'to-type': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
