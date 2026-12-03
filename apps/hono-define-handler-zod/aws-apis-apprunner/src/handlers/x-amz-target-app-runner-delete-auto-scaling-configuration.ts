import { Hono } from 'hono'
import { postXAmzTargetAppRunnerDeleteAutoScalingConfigurationHandler } from '../routes'

export const xAmzTargetAppRunnerDeleteAutoScalingConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.DeleteAutoScalingConfiguration',
  postXAmzTargetAppRunnerDeleteAutoScalingConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
