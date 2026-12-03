import { Hono } from 'hono'
import { postXAmzTargetAppRunnerDescribeCustomDomainsHandler } from '../routes'

export const xAmzTargetAppRunnerDescribeCustomDomainsHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.DescribeCustomDomains',
  postXAmzTargetAppRunnerDescribeCustomDomainsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
