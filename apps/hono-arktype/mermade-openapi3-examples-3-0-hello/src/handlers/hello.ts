import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const helloHandler = new Hono().get(
  '/hello',
  sValidator('query', type({ name: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
