import { Hono } from 'hono'
import { postXAmzTargetGameLiftDeleteMatchmakingConfigurationHandler } from '../routes'

export const xAmzTargetGameLiftDeleteMatchmakingConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DeleteMatchmakingConfiguration',
  postXAmzTargetGameLiftDeleteMatchmakingConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
