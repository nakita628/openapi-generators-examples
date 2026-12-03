import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DescribeAgentVersionsHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DescribeAgentVersionsHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DescribeAgentVersions',
  postXAmzTargetOpsWorks20130218DescribeAgentVersionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
