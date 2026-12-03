import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const configHandler = new Hono().post(
  '/config',
  sValidator('json', type({ 'log-slow-requests-time-ms': 'number.integer' })),
  (c) => { throw new Error('Not implemented') },
)
