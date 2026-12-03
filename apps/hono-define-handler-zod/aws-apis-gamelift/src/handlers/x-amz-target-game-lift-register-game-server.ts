import { Hono } from 'hono'
import { postXAmzTargetGameLiftRegisterGameServerHandler } from '../routes'

export const xAmzTargetGameLiftRegisterGameServerHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.RegisterGameServer',
  postXAmzTargetGameLiftRegisterGameServerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
