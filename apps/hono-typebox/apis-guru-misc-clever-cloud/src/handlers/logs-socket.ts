import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const logsSocketHandler = new Hono().get(
  '/logs-socket/:appId',
  tbValidator('param', Type.Object({ appId: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
