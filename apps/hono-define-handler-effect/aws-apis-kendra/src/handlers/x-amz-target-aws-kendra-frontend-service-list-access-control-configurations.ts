import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceListAccessControlConfigurationsHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceListAccessControlConfigurationsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSKendraFrontendService.ListAccessControlConfigurations',
    postXAmzTargetAWSKendraFrontendServiceListAccessControlConfigurationsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
