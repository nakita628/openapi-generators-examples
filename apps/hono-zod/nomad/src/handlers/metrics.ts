import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const metricsHandler = new Hono().get(
  '/metrics',
  sValidator('query', z.object({ format: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
