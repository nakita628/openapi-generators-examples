import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824ListLoggingConfigurationsHandler } from '../routes'

export const xAmzTargetAwswaf20150824ListLoggingConfigurationsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.ListLoggingConfigurations',
  postXAmzTargetAWSWAF20150824ListLoggingConfigurationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
