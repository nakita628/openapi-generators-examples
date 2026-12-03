import { Hono } from 'hono'
import { getStatsHandler } from '../routes'

export const statsHandler = new Hono().get(
  '/stats',
  getStatsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
