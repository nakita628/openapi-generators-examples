import { Hono } from 'hono'
import { postXAmzTargetAppRunnerDescribeVpcIngressConnectionHandler } from '../routes'

export const xAmzTargetAppRunnerDescribeVpcIngressConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.DescribeVpcIngressConnection',
  postXAmzTargetAppRunnerDescribeVpcIngressConnectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
