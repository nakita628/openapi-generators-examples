import { Hono } from 'hono'
import { getWebsocketHandler } from '../routes'

export const websocketHandler = new Hono().get(
  '/websocket',
  getWebsocketHandler(async (c) => { throw new Error('Not implemented') }),
)
