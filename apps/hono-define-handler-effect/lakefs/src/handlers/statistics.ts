import { Hono } from 'hono'
import { postStatisticsHandler } from '../routes'

export const statisticsHandler = new Hono().post(
  '/statistics',
  postStatisticsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
