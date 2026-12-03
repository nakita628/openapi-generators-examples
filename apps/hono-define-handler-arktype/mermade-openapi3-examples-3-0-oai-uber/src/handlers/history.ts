import { Hono } from 'hono'
import { getHistoryHandler } from '../routes'

export const historyHandler = new Hono().get(
  '/history',
  getHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
