import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DescribeStackSummaryHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DescribeStackSummaryHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DescribeStackSummary',
  postXAmzTargetOpsWorks20130218DescribeStackSummaryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
