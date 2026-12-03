import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const metricsHandler = new Hono().get(
  '/metrics',
  sValidator('query', v.partial(v.object({ format: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
