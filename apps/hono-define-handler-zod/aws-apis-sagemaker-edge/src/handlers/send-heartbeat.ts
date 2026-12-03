import { Hono } from 'hono'
import { postSendHeartbeatHandler } from '../routes'

export const sendHeartbeatHandler = new Hono().post(
  '/SendHeartbeat',
  postSendHeartbeatHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
