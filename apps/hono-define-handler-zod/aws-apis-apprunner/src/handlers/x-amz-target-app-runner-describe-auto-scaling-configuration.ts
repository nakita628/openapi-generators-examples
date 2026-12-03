import { Hono } from 'hono'
import { postXAmzTargetAppRunnerDescribeAutoScalingConfigurationHandler } from '../routes'

export const xAmzTargetAppRunnerDescribeAutoScalingConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.DescribeAutoScalingConfiguration',
  postXAmzTargetAppRunnerDescribeAutoScalingConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
