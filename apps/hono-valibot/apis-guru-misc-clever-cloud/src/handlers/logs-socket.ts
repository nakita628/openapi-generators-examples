import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const logsSocketHandler = new Hono().get(
  '/logs-socket/:appId',
  sValidator('param', v.object({ appId: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
