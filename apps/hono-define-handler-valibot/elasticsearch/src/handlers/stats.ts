import { Hono } from 'hono'
import { getStatsHandler, getStatsMetricHandler } from '../routes'

export const statsHandler = new Hono()
  .get(
    '/_stats',
    getStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_stats/:metric',
    getStatsMetricHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
