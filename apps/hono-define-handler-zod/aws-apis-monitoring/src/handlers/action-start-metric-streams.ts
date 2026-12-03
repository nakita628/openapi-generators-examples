import { Hono } from 'hono'
import { getActionStartMetricStreamsHandler, postActionStartMetricStreamsHandler } from '../routes'

export const actionStartMetricStreamsHandler = new Hono()
  .get(
    '/#Action=StartMetricStreams',
    getActionStartMetricStreamsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=StartMetricStreams',
    postActionStartMetricStreamsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
