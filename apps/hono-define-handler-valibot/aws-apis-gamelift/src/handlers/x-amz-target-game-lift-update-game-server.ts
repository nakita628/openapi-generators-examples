import { Hono } from 'hono'
import { postXAmzTargetGameLiftUpdateGameServerHandler } from '../routes'

export const xAmzTargetGameLiftUpdateGameServerHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.UpdateGameServer',
  postXAmzTargetGameLiftUpdateGameServerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
