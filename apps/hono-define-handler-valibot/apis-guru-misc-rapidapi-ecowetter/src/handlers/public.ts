import { Hono } from 'hono'
import { getPublicHistoryHandler } from '../routes'

export const publicHandler = new Hono().get(
  '/public/history',
  getPublicHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
