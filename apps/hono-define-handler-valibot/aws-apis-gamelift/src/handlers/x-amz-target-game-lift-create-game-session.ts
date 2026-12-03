import { Hono } from 'hono'
import { postXAmzTargetGameLiftCreateGameSessionHandler } from '../routes'

export const xAmzTargetGameLiftCreateGameSessionHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.CreateGameSession',
  postXAmzTargetGameLiftCreateGameSessionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
