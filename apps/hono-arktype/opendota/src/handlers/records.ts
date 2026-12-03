import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const recordsHandler = new Hono().get(
  '/records/:field',
  sValidator('param', type({ field: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
