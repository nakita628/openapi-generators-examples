import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceStopConfigurationRecorderHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceStopConfigurationRecorderHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.StopConfigurationRecorder',
  postXAmzTargetStarlingDoveServiceStopConfigurationRecorderHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
