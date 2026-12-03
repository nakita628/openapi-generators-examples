import { Hono } from 'hono'
import { postXAmzTargetGameLiftClaimGameServerHandler } from '../routes'

export const xAmzTargetGameLiftClaimGameServerHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.ClaimGameServer',
  postXAmzTargetGameLiftClaimGameServerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
