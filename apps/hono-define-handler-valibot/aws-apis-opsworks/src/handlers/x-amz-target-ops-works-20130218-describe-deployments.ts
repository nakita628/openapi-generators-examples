import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DescribeDeploymentsHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DescribeDeploymentsHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DescribeDeployments',
  postXAmzTargetOpsWorks20130218DescribeDeploymentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
