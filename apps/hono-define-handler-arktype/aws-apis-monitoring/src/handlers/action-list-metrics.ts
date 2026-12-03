import { Hono } from 'hono'
import { getActionListMetricsHandler, postActionListMetricsHandler } from '../routes'

export const actionListMetricsHandler = new Hono()
  .get(
    '/#Action=ListMetrics',
    getActionListMetricsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListMetrics',
    postActionListMetricsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
