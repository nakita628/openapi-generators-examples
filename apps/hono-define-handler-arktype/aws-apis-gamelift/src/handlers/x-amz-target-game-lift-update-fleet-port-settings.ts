import { Hono } from 'hono'
import { postXAmzTargetGameLiftUpdateFleetPortSettingsHandler } from '../routes'

export const xAmzTargetGameLiftUpdateFleetPortSettingsHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.UpdateFleetPortSettings',
  postXAmzTargetGameLiftUpdateFleetPortSettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
