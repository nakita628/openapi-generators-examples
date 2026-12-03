import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DescribeStacksHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DescribeStacksHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DescribeStacks',
  postXAmzTargetOpsWorks20130218DescribeStacksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
