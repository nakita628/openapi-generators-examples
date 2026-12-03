import { Hono } from 'hono'
import { postXAmzTargetGameLiftDescribeGameSessionsHandler } from '../routes'

export const xAmzTargetGameLiftDescribeGameSessionsHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeGameSessions',
  postXAmzTargetGameLiftDescribeGameSessionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
