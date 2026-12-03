import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const resolveHandler = new Hono().get(
  '/resolve',
  sValidator('query', type({ url: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
