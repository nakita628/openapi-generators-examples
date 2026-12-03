import { Hono } from 'hono'
import { postXAmzTargetLogs20140328DescribeLogGroupsHandler } from '../routes'

export const xAmzTargetLogs20140328DescribeLogGroupsHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DescribeLogGroups',
  postXAmzTargetLogs20140328DescribeLogGroupsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
