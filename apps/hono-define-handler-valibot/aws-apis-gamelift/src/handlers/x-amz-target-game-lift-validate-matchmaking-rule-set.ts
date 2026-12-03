import { Hono } from 'hono'
import { postXAmzTargetGameLiftValidateMatchmakingRuleSetHandler } from '../routes'

export const xAmzTargetGameLiftValidateMatchmakingRuleSetHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.ValidateMatchmakingRuleSet',
  postXAmzTargetGameLiftValidateMatchmakingRuleSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
