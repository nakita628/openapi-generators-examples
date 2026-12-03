import { Hono } from 'hono'
import { getWimStatusHandler } from '../routes'

export const wimHandler = new Hono().get(
  '/wim/status',
  getWimStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
