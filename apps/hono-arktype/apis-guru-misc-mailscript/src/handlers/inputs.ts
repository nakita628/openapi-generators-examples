import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const inputsHandler = new Hono().get(
  '/inputs',
  sValidator('query', type({ 'name?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
