import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const asyncEventHandler = new Hono().get(
  '/async_event/',
  sValidator('query', type({ 'last_id?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
