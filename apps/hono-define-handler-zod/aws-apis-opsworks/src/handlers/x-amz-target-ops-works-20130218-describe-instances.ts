import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DescribeInstancesHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DescribeInstancesHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DescribeInstances',
  postXAmzTargetOpsWorks20130218DescribeInstancesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
