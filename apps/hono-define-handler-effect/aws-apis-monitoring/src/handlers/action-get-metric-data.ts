import { Hono } from 'hono'
import { getActionGetMetricDataHandler, postActionGetMetricDataHandler } from '../routes'

export const actionGetMetricDataHandler = new Hono()
  .get(
    '/#Action=GetMetricData',
    getActionGetMetricDataHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetMetricData',
    postActionGetMetricDataHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
