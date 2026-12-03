import { Hono } from 'hono'
import { getActionListMetricStreamsHandler, postActionListMetricStreamsHandler } from '../routes'

export const actionListMetricStreamsHandler = new Hono()
  .get(
    '/#Action=ListMetricStreams',
    getActionListMetricStreamsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListMetricStreams',
    postActionListMetricStreamsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
