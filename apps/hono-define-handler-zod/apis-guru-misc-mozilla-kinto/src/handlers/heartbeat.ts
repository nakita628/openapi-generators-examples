import { Hono } from 'hono'
import { getHeartbeatHandler } from '../routes'

export const heartbeatHandler = new Hono().get(
  '/__heartbeat__',
  getHeartbeatHandler(async (c) => { throw new Error('Not implemented') }),
)
