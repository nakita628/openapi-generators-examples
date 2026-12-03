import { Hono } from 'hono'
import { postXAmzTargetGameLiftUpdateGameServerGroupHandler } from '../routes'

export const xAmzTargetGameLiftUpdateGameServerGroupHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.UpdateGameServerGroup',
  postXAmzTargetGameLiftUpdateGameServerGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
