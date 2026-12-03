import { Hono } from 'hono'
import { postXAmzTargetAppRunnerListObservabilityConfigurationsHandler } from '../routes'

export const xAmzTargetAppRunnerListObservabilityConfigurationsHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.ListObservabilityConfigurations',
  postXAmzTargetAppRunnerListObservabilityConfigurationsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
