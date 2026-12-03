import { Hono } from 'hono'
import { postXAmzTargetLogs20140328DescribeDestinationsHandler } from '../routes'

export const xAmzTargetLogs20140328DescribeDestinationsHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DescribeDestinations',
  postXAmzTargetLogs20140328DescribeDestinationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
