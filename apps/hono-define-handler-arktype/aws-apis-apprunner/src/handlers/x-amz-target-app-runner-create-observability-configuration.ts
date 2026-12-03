import { Hono } from 'hono'
import { postXAmzTargetAppRunnerCreateObservabilityConfigurationHandler } from '../routes'

export const xAmzTargetAppRunnerCreateObservabilityConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.CreateObservabilityConfiguration',
  postXAmzTargetAppRunnerCreateObservabilityConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
