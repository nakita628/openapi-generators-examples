import { Hono } from 'hono'
import { postXAmzTargetGameLiftCreateMatchmakingConfigurationHandler } from '../routes'

export const xAmzTargetGameLiftCreateMatchmakingConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.CreateMatchmakingConfiguration',
  postXAmzTargetGameLiftCreateMatchmakingConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
