import { Hono } from 'hono'
import { postXAmzTargetGameLiftDescribeInstancesHandler } from '../routes'

export const xAmzTargetGameLiftDescribeInstancesHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeInstances',
  postXAmzTargetGameLiftDescribeInstancesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
