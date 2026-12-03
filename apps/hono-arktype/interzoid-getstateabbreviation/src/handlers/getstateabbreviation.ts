import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getstateabbreviationHandler = new Hono().get(
  '/getstateabbreviation',
  sValidator('query', type({ license: 'string', state: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
