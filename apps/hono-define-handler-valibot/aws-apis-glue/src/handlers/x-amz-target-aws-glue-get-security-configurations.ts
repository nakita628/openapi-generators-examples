import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetSecurityConfigurationsHandler } from '../routes'

export const xAmzTargetAwsGlueGetSecurityConfigurationsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetSecurityConfigurations',
  postXAmzTargetAWSGlueGetSecurityConfigurationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
