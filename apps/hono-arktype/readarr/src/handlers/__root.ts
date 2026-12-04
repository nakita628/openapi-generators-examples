import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const rootHandler = new Hono().get(
  '/',
  sValidator('param', type({ path: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
