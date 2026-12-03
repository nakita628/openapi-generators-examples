import { Hono } from 'hono'
import { postXAmzTargetGameLiftDescribeComputeHandler } from '../routes'

export const xAmzTargetGameLiftDescribeComputeHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeCompute',
  postXAmzTargetGameLiftDescribeComputeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
