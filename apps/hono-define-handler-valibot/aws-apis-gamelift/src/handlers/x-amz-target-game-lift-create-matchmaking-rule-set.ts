import { Hono } from 'hono'
import { postXAmzTargetGameLiftCreateMatchmakingRuleSetHandler } from '../routes'

export const xAmzTargetGameLiftCreateMatchmakingRuleSetHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.CreateMatchmakingRuleSet',
  postXAmzTargetGameLiftCreateMatchmakingRuleSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
