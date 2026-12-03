import { Hono } from 'hono'
import { postXAmzTargetLogs20140328DescribeAccountPoliciesHandler } from '../routes'

export const xAmzTargetLogs20140328DescribeAccountPoliciesHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DescribeAccountPolicies',
  postXAmzTargetLogs20140328DescribeAccountPoliciesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
