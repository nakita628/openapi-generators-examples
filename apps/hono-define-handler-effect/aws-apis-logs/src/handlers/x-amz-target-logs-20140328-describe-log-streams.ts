import { Hono } from 'hono'
import { postXAmzTargetLogs20140328DescribeLogStreamsHandler } from '../routes'

export const xAmzTargetLogs20140328DescribeLogStreamsHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DescribeLogStreams',
  postXAmzTargetLogs20140328DescribeLogStreamsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
