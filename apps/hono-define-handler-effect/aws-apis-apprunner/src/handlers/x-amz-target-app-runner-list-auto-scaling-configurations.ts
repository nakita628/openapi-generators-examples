import { Hono } from 'hono'
import { postXAmzTargetAppRunnerListAutoScalingConfigurationsHandler } from '../routes'

export const xAmzTargetAppRunnerListAutoScalingConfigurationsHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.ListAutoScalingConfigurations',
  postXAmzTargetAppRunnerListAutoScalingConfigurationsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
