import { Hono } from 'hono'
import { getActionDeleteMetricStreamHandler, postActionDeleteMetricStreamHandler } from '../routes'

export const actionDeleteMetricStreamHandler = new Hono()
  .get(
    '/#Action=DeleteMetricStream',
    getActionDeleteMetricStreamHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteMetricStream',
    postActionDeleteMetricStreamHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
