import { Hono } from 'hono'
import { getActionPutMetricStreamHandler, postActionPutMetricStreamHandler } from '../routes'

export const actionPutMetricStreamHandler = new Hono()
  .get(
    '/#Action=PutMetricStream',
    getActionPutMetricStreamHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PutMetricStream',
    postActionPutMetricStreamHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
