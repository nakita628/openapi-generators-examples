import { Hono } from 'hono'
import { getStatisticsHandler } from '../routes'

export const statisticsHandler = new Hono().get(
  '/statistics',
  getStatisticsHandler(async (c) => { throw new Error('Not implemented') }),
)
