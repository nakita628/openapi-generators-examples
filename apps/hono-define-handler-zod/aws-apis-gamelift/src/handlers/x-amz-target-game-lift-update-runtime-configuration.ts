import { Hono } from 'hono'
import { postXAmzTargetGameLiftUpdateRuntimeConfigurationHandler } from '../routes'

export const xAmzTargetGameLiftUpdateRuntimeConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.UpdateRuntimeConfiguration',
  postXAmzTargetGameLiftUpdateRuntimeConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
