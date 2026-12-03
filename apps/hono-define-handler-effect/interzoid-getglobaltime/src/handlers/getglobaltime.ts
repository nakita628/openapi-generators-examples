import { Hono } from 'hono'
import { getGetglobaltimeHandler } from '../routes'

export const getglobaltimeHandler = new Hono().get(
  '/getglobaltime',
  getGetglobaltimeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
