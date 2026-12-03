import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceStartConfigurationRecorderHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceStartConfigurationRecorderHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.StartConfigurationRecorder',
  postXAmzTargetStarlingDoveServiceStartConfigurationRecorderHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
