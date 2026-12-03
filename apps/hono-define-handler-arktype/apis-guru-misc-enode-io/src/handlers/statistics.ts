import { Hono } from 'hono'
import { getStatisticsChargingHandler } from '../routes'

export const statisticsHandler = new Hono().get(
  '/statistics/charging',
  getStatisticsChargingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
