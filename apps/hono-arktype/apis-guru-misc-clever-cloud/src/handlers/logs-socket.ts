import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const logsSocketHandler = new Hono().get(
  '/logs-socket/:appId',
  sValidator('param', type({ appId: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
