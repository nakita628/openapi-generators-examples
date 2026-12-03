import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const reolinkHandler = new Hono().get(
  '/reolink/detect',
  sValidator('query', type({ 'host?': 'string', 'username?': 'string', 'password?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
