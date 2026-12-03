import { Hono } from 'hono'
import { getActionStopMetricStreamsHandler, postActionStopMetricStreamsHandler } from '../routes'

export const actionStopMetricStreamsHandler = new Hono()
  .get(
    '/#Action=StopMetricStreams',
    getActionStopMetricStreamsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=StopMetricStreams',
    postActionStopMetricStreamsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
