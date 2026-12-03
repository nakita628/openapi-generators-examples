import { Hono } from 'hono'
import { getStatsHandler, getStatsHistoryHandler } from '../routes'

export const statsHandler = new Hono()
  .get(
    '/stats',
    getStatsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/history',
    getStatsHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
