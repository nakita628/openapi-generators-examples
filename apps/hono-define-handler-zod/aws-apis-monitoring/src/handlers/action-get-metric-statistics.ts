import { Hono } from 'hono'
import {
  getActionGetMetricStatisticsHandler,
  postActionGetMetricStatisticsHandler,
} from '../routes'

export const actionGetMetricStatisticsHandler = new Hono()
  .get(
    '/#Action=GetMetricStatistics',
    getActionGetMetricStatisticsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetMetricStatistics',
    postActionGetMetricStatisticsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
