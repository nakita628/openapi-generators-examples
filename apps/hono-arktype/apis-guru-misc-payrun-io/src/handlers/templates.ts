import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const templatesHandler = new Hono().get(
  '/Templates',
  sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
