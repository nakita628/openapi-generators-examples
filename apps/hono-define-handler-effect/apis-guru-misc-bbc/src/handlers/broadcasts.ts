import { Hono } from 'hono'
import { getBroadcastsHandler } from '../routes'

export const broadcastsHandler = new Hono().get(
  '/broadcasts',
  getBroadcastsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
