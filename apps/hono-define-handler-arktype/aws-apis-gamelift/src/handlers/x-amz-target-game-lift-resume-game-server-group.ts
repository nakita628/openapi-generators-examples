import { Hono } from 'hono'
import { postXAmzTargetGameLiftResumeGameServerGroupHandler } from '../routes'

export const xAmzTargetGameLiftResumeGameServerGroupHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.ResumeGameServerGroup',
  postXAmzTargetGameLiftResumeGameServerGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
