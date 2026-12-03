import { Hono } from 'hono'
import { postXAmzTargetGameLiftDescribeGameSessionQueuesHandler } from '../routes'

export const xAmzTargetGameLiftDescribeGameSessionQueuesHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeGameSessionQueues',
  postXAmzTargetGameLiftDescribeGameSessionQueuesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
