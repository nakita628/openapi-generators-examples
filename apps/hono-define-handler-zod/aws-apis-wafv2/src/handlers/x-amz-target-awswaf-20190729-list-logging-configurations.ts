import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729ListLoggingConfigurationsHandler } from '../routes'

export const xAmzTargetAwswaf20190729ListLoggingConfigurationsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.ListLoggingConfigurations',
  postXAmzTargetAWSWAF20190729ListLoggingConfigurationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
