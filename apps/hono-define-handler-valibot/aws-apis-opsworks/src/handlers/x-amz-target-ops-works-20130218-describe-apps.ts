import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DescribeAppsHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DescribeAppsHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DescribeApps',
  postXAmzTargetOpsWorks20130218DescribeAppsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
