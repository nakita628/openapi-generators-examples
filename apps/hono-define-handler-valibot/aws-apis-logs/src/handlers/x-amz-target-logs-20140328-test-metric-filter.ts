import { Hono } from 'hono'
import { postXAmzTargetLogs20140328TestMetricFilterHandler } from '../routes'

export const xAmzTargetLogs20140328TestMetricFilterHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.TestMetricFilter',
  postXAmzTargetLogs20140328TestMetricFilterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
