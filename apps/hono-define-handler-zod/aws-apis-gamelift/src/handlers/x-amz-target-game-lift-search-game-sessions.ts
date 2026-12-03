import { Hono } from 'hono'
import { postXAmzTargetGameLiftSearchGameSessionsHandler } from '../routes'

export const xAmzTargetGameLiftSearchGameSessionsHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.SearchGameSessions',
  postXAmzTargetGameLiftSearchGameSessionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
