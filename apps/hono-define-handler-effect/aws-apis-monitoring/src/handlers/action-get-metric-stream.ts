import { Hono } from 'hono'
import { getActionGetMetricStreamHandler, postActionGetMetricStreamHandler } from '../routes'

export const actionGetMetricStreamHandler = new Hono()
  .get(
    '/#Action=GetMetricStream',
    getActionGetMetricStreamHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetMetricStream',
    postActionGetMetricStreamHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
