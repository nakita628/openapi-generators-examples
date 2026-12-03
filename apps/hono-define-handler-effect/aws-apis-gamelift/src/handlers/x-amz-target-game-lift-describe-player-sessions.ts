import { Hono } from 'hono'
import { postXAmzTargetGameLiftDescribePlayerSessionsHandler } from '../routes'

export const xAmzTargetGameLiftDescribePlayerSessionsHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribePlayerSessions',
  postXAmzTargetGameLiftDescribePlayerSessionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
