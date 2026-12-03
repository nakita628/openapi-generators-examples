import { Hono } from 'hono'
import { postXAmzTargetGameLiftStartGameSessionPlacementHandler } from '../routes'

export const xAmzTargetGameLiftStartGameSessionPlacementHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.StartGameSessionPlacement',
  postXAmzTargetGameLiftStartGameSessionPlacementHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
