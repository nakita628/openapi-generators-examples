import { Hono } from 'hono'
import { postXAmzTargetGameLiftCreateGameServerGroupHandler } from '../routes'

export const xAmzTargetGameLiftCreateGameServerGroupHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.CreateGameServerGroup',
  postXAmzTargetGameLiftCreateGameServerGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
