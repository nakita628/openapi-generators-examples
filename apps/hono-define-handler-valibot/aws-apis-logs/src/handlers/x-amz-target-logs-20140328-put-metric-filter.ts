import { Hono } from 'hono'
import { postXAmzTargetLogs20140328PutMetricFilterHandler } from '../routes'

export const xAmzTargetLogs20140328PutMetricFilterHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.PutMetricFilter',
  postXAmzTargetLogs20140328PutMetricFilterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
