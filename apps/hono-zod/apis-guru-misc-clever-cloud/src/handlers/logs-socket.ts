import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const logsSocketHandler = new Hono().get(
  '/logs-socket/:appId',
  sValidator('param', z.object({ appId: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
