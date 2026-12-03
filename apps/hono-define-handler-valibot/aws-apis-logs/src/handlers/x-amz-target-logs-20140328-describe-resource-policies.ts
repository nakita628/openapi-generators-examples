import { Hono } from 'hono'
import { postXAmzTargetLogs20140328DescribeResourcePoliciesHandler } from '../routes'

export const xAmzTargetLogs20140328DescribeResourcePoliciesHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DescribeResourcePolicies',
  postXAmzTargetLogs20140328DescribeResourcePoliciesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
