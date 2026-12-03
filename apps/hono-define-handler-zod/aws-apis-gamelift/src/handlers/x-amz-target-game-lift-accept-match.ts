import { Hono } from 'hono'
import { postXAmzTargetGameLiftAcceptMatchHandler } from '../routes'

export const xAmzTargetGameLiftAcceptMatchHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.AcceptMatch',
  postXAmzTargetGameLiftAcceptMatchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
