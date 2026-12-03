import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DescribeRdsDbInstancesHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DescribeRdsDbInstancesHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DescribeRdsDbInstances',
  postXAmzTargetOpsWorks20130218DescribeRdsDbInstancesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
