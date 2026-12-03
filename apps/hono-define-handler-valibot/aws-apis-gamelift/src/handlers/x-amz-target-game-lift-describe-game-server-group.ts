import { Hono } from 'hono'
import { postXAmzTargetGameLiftDescribeGameServerGroupHandler } from '../routes'

export const xAmzTargetGameLiftDescribeGameServerGroupHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeGameServerGroup',
  postXAmzTargetGameLiftDescribeGameServerGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
