import { Hono } from 'hono'
import { getUtilPingHandler } from '../routes'

export const utilHandler = new Hono().get(
  '/util/ping',
  getUtilPingHandler(async (c) => { throw new Error('Not implemented') }),
)
