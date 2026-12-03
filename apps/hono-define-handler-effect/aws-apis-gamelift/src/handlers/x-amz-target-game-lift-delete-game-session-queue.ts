import { Hono } from 'hono'
import { postXAmzTargetGameLiftDeleteGameSessionQueueHandler } from '../routes'

export const xAmzTargetGameLiftDeleteGameSessionQueueHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DeleteGameSessionQueue',
  postXAmzTargetGameLiftDeleteGameSessionQueueHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
