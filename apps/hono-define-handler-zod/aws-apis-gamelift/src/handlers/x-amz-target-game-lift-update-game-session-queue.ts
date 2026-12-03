import { Hono } from 'hono'
import { postXAmzTargetGameLiftUpdateGameSessionQueueHandler } from '../routes'

export const xAmzTargetGameLiftUpdateGameSessionQueueHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.UpdateGameSessionQueue',
  postXAmzTargetGameLiftUpdateGameSessionQueueHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
