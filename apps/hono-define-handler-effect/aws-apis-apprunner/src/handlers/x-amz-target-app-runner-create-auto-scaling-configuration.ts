import { Hono } from 'hono'
import { postXAmzTargetAppRunnerCreateAutoScalingConfigurationHandler } from '../routes'

export const xAmzTargetAppRunnerCreateAutoScalingConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.CreateAutoScalingConfiguration',
  postXAmzTargetAppRunnerCreateAutoScalingConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
