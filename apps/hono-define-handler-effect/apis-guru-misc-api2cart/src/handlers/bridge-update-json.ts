import { Hono } from 'hono'
import { postBridgeUpdateJsonHandler } from '../routes'

export const bridgeUpdateJsonHandler = new Hono().post(
  '/bridge.update.json',
  postBridgeUpdateJsonHandler(async (c) => { throw new Error('Not implemented') }),
)
