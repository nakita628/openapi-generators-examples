import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const devicesHandler = new Hono().get(
  '/devices',
  sValidator('query', type({ 'os?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
