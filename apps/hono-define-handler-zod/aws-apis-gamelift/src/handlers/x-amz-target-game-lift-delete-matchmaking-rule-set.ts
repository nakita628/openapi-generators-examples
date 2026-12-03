import { Hono } from 'hono'
import { postXAmzTargetGameLiftDeleteMatchmakingRuleSetHandler } from '../routes'

export const xAmzTargetGameLiftDeleteMatchmakingRuleSetHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DeleteMatchmakingRuleSet',
  postXAmzTargetGameLiftDeleteMatchmakingRuleSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
