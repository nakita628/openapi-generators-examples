import { Hono } from 'hono'
import { postXAmzTargetGameLiftDescribeGameSessionDetailsHandler } from '../routes'

export const xAmzTargetGameLiftDescribeGameSessionDetailsHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeGameSessionDetails',
  postXAmzTargetGameLiftDescribeGameSessionDetailsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
