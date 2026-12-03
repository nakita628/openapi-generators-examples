import { Hono } from 'hono'
import {
  postMetricsCurrentInstanceIdHandler,
  postMetricsUserdataInstanceIdHandler,
  postMetricsHistoricalInstanceIdHandler,
  postMetricsDataHandler,
} from '../routes'

export const metricsHandler = new Hono()
  .post(
    '/metrics/current/:InstanceId',
    postMetricsCurrentInstanceIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/metrics/userdata/:InstanceId',
    postMetricsUserdataInstanceIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/metrics/historical/:InstanceId',
    postMetricsHistoricalInstanceIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/metrics/data',
    postMetricsDataHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
