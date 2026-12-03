import { Hono } from 'hono'
import { postXAmzTargetAppRunnerDeleteObservabilityConfigurationHandler } from '../routes'

export const xAmzTargetAppRunnerDeleteObservabilityConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.DeleteObservabilityConfiguration',
  postXAmzTargetAppRunnerDeleteObservabilityConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
