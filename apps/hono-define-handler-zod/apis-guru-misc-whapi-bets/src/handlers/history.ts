import { Hono } from 'hono'
import { getHistoryHandler } from '../routes'

export const historyHandler = new Hono().get(
  '/history',
  getHistoryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
