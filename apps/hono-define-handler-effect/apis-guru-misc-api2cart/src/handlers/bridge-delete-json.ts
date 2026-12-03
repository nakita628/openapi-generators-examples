import { Hono } from 'hono'
import { postBridgeDeleteJsonHandler } from '../routes'

export const bridgeDeleteJsonHandler = new Hono().post(
  '/bridge.delete.json',
  postBridgeDeleteJsonHandler(async (c) => { throw new Error('Not implemented') }),
)
