import { Hono } from 'hono'
import { getStatsAppHandler, getStatsDbHandler } from '../routes'

export const statsHandler = new Hono()
  .get(
    '/stats/app',
    getStatsAppHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/db',
    getStatsDbHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
