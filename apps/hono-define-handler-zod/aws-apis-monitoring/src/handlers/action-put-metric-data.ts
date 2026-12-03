import { Hono } from 'hono'
import { getActionPutMetricDataHandler, postActionPutMetricDataHandler } from '../routes'

export const actionPutMetricDataHandler = new Hono()
  .get(
    '/#Action=PutMetricData',
    getActionPutMetricDataHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PutMetricData',
    postActionPutMetricDataHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
