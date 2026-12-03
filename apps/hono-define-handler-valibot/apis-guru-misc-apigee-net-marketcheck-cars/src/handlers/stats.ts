import { Hono } from 'hono'
import { getStatsCarHandler } from '../routes'

export const statsHandler = new Hono().get(
  '/stats/car',
  getStatsCarHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
