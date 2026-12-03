import { Hono } from 'hono'
import { getStatisticsHandler } from '../routes'

export const statisticsHandler = new Hono().get(
  '/statistics',
  getStatisticsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
