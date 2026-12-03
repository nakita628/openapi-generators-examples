import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const globalAlertsHandler = new Hono().get(
  '/GlobalAlerts/',
  sValidator('query', z.object({ includestreaming: z.stringbool().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
