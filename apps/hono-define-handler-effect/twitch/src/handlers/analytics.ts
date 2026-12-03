import { Hono } from 'hono'
import { getAnalyticsExtensionsHandler, getAnalyticsGamesHandler } from '../routes'

export const analyticsHandler = new Hono()
  .get(
    '/analytics/extensions',
    getAnalyticsExtensionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analytics/games',
    getAnalyticsGamesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
