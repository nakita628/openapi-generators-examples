import { Hono } from 'hono'
import { postXAmzTargetGameLiftCreatePlayerSessionsHandler } from '../routes'

export const xAmzTargetGameLiftCreatePlayerSessionsHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.CreatePlayerSessions',
  postXAmzTargetGameLiftCreatePlayerSessionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
