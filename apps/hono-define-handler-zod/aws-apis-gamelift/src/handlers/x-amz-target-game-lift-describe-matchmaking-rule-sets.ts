import { Hono } from 'hono'
import { postXAmzTargetGameLiftDescribeMatchmakingRuleSetsHandler } from '../routes'

export const xAmzTargetGameLiftDescribeMatchmakingRuleSetsHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeMatchmakingRuleSets',
  postXAmzTargetGameLiftDescribeMatchmakingRuleSetsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
