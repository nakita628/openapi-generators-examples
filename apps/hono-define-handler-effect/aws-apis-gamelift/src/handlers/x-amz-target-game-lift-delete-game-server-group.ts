import { Hono } from 'hono'
import { postXAmzTargetGameLiftDeleteGameServerGroupHandler } from '../routes'

export const xAmzTargetGameLiftDeleteGameServerGroupHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DeleteGameServerGroup',
  postXAmzTargetGameLiftDeleteGameServerGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
