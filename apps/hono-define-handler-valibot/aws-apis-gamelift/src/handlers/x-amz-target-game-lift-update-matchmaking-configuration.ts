import { Hono } from 'hono'
import { postXAmzTargetGameLiftUpdateMatchmakingConfigurationHandler } from '../routes'

export const xAmzTargetGameLiftUpdateMatchmakingConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.UpdateMatchmakingConfiguration',
  postXAmzTargetGameLiftUpdateMatchmakingConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
