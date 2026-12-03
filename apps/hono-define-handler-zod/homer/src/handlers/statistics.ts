import { Hono } from 'hono'
import {
  postStatisticsQueryHandler,
  getStatisticsDatabasesHandler,
  getStatisticsMeasurementsHandler,
  getStatisticsMetricsHandler,
  getStatisticsTagsHandler,
} from '../routes'

export const statisticsHandler = new Hono()
  .post(
    '/statistics/query',
    postStatisticsQueryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/statistics/databases',
    getStatisticsDatabasesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/statistics/measurements',
    getStatisticsMeasurementsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/statistics/metrics',
    getStatisticsMetricsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/statistics/tags',
    getStatisticsTagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
