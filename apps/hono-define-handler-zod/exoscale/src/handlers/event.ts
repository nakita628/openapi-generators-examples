import { Hono } from 'hono'
import { getEventHandler } from '../routes'

export const eventHandler = new Hono().get(
  '/event',
  getEventHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
