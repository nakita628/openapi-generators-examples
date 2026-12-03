import { Hono } from 'hono'
import { postXAmzTargetGameLiftStartMatchmakingHandler } from '../routes'

export const xAmzTargetGameLiftStartMatchmakingHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.StartMatchmaking',
  postXAmzTargetGameLiftStartMatchmakingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
