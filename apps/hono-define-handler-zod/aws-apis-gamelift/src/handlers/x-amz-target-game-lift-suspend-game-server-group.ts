import { Hono } from 'hono'
import { postXAmzTargetGameLiftSuspendGameServerGroupHandler } from '../routes'

export const xAmzTargetGameLiftSuspendGameServerGroupHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.SuspendGameServerGroup',
  postXAmzTargetGameLiftSuspendGameServerGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
