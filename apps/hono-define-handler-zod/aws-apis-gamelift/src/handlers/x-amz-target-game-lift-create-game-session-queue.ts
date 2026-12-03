import { Hono } from 'hono'
import { postXAmzTargetGameLiftCreateGameSessionQueueHandler } from '../routes'

export const xAmzTargetGameLiftCreateGameSessionQueueHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.CreateGameSessionQueue',
  postXAmzTargetGameLiftCreateGameSessionQueueHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
