import { Hono } from 'hono'
import { postUsageStatisticsHandler, getUsageHandler } from '../routes'

export const usageHandler = new Hono()
  .post(
    '/usage/statistics',
    postUsageStatisticsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/usage',
    getUsageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
