import { Hono } from 'hono'
import { postXAmzTargetGameLiftDescribeMatchmakingConfigurationsHandler } from '../routes'

export const xAmzTargetGameLiftDescribeMatchmakingConfigurationsHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeMatchmakingConfigurations',
  postXAmzTargetGameLiftDescribeMatchmakingConfigurationsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
