import { Hono } from 'hono'
import { postXAmzTargetAppRunnerDescribeObservabilityConfigurationHandler } from '../routes'

export const xAmzTargetAppRunnerDescribeObservabilityConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.DescribeObservabilityConfiguration',
  postXAmzTargetAppRunnerDescribeObservabilityConfigurationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
