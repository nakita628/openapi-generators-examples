import { Hono } from 'hono'
import { postXAmzTargetLogs20140328DeleteMetricFilterHandler } from '../routes'

export const xAmzTargetLogs20140328DeleteMetricFilterHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DeleteMetricFilter',
  postXAmzTargetLogs20140328DeleteMetricFilterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
