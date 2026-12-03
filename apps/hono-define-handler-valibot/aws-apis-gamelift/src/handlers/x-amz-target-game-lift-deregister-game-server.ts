import { Hono } from 'hono'
import { postXAmzTargetGameLiftDeregisterGameServerHandler } from '../routes'

export const xAmzTargetGameLiftDeregisterGameServerHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DeregisterGameServer',
  postXAmzTargetGameLiftDeregisterGameServerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
