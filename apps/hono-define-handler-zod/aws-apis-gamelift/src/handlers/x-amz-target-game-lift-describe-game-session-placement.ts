import { Hono } from 'hono'
import { postXAmzTargetGameLiftDescribeGameSessionPlacementHandler } from '../routes'

export const xAmzTargetGameLiftDescribeGameSessionPlacementHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeGameSessionPlacement',
  postXAmzTargetGameLiftDescribeGameSessionPlacementHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
