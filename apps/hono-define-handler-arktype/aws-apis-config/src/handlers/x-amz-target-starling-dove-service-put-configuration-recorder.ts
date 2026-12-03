import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServicePutConfigurationRecorderHandler } from '../routes'

export const xAmzTargetStarlingDoveServicePutConfigurationRecorderHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutConfigurationRecorder',
  postXAmzTargetStarlingDoveServicePutConfigurationRecorderHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
