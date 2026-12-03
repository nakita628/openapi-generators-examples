import { Hono } from 'hono'
import { postXAmzTargetLogs20140328DescribeQueriesHandler } from '../routes'

export const xAmzTargetLogs20140328DescribeQueriesHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DescribeQueries',
  postXAmzTargetLogs20140328DescribeQueriesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
