import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128ListLoggingConfigurationsHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128ListLoggingConfigurationsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.ListLoggingConfigurations',
  postXAmzTargetAWSWAFRegional20161128ListLoggingConfigurationsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
