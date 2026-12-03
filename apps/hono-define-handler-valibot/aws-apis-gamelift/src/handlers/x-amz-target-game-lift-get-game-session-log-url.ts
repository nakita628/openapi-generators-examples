import { Hono } from 'hono'
import { postXAmzTargetGameLiftGetGameSessionLogUrlHandler } from '../routes'

export const xAmzTargetGameLiftGetGameSessionLogUrlHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.GetGameSessionLogUrl',
  postXAmzTargetGameLiftGetGameSessionLogUrlHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
