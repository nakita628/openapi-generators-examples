import { Hono } from 'hono'
import { getHeartbeatHandler } from '../routes'

export const heartbeatHandler = new Hono().get(
  '/heartbeat',
  getHeartbeatHandler(async (c) => { throw new Error('Not implemented') }),
)
