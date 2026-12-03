import { Hono } from 'hono'
import { postXAmzTargetGameLiftUpdateGameSessionHandler } from '../routes'

export const xAmzTargetGameLiftUpdateGameSessionHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.UpdateGameSession',
  postXAmzTargetGameLiftUpdateGameSessionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
