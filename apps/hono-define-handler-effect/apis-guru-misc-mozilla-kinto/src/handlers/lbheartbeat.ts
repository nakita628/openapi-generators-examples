import { Hono } from 'hono'
import { getLbheartbeatHandler } from '../routes'

export const lbheartbeatHandler = new Hono().get(
  '/__lbheartbeat__',
  getLbheartbeatHandler(async (c) => { throw new Error('Not implemented') }),
)
