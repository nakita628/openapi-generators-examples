import { Hono } from 'hono'
import { postGetQueryStatisticsHandler } from '../routes'

export const getQueryStatisticsHandler = new Hono().post(
  '/GetQueryStatistics',
  postGetQueryStatisticsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
