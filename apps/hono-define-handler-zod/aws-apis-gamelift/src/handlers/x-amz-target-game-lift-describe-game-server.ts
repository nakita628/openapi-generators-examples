import { Hono } from 'hono'
import { postXAmzTargetGameLiftDescribeGameServerHandler } from '../routes'

export const xAmzTargetGameLiftDescribeGameServerHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeGameServer',
  postXAmzTargetGameLiftDescribeGameServerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
