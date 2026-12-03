import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const metricsHandler = new Hono().get(
  '/metrics',
  sValidator('query', type({ 'format?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
