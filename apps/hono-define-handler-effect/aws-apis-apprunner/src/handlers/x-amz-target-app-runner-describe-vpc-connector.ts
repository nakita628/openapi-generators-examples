import { Hono } from 'hono'
import { postXAmzTargetAppRunnerDescribeVpcConnectorHandler } from '../routes'

export const xAmzTargetAppRunnerDescribeVpcConnectorHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.DescribeVpcConnector',
  postXAmzTargetAppRunnerDescribeVpcConnectorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
