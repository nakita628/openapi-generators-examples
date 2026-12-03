import { Hono } from 'hono'
import { postXAmzTargetGameLiftStopGameSessionPlacementHandler } from '../routes'

export const xAmzTargetGameLiftStopGameSessionPlacementHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.StopGameSessionPlacement',
  postXAmzTargetGameLiftStopGameSessionPlacementHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
