import { Hono } from 'hono'
import { postXAmzTargetGameLiftDescribeMatchmakingHandler } from '../routes'

export const xAmzTargetGameLiftDescribeMatchmakingHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeMatchmaking',
  postXAmzTargetGameLiftDescribeMatchmakingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
