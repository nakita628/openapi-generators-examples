import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDeleteConfigurationRecorderHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDeleteConfigurationRecorderHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteConfigurationRecorder',
  postXAmzTargetStarlingDoveServiceDeleteConfigurationRecorderHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
