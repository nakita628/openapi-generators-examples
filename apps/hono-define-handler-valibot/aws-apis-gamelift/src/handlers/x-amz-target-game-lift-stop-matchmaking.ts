import { Hono } from 'hono'
import { postXAmzTargetGameLiftStopMatchmakingHandler } from '../routes'

export const xAmzTargetGameLiftStopMatchmakingHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.StopMatchmaking',
  postXAmzTargetGameLiftStopMatchmakingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
