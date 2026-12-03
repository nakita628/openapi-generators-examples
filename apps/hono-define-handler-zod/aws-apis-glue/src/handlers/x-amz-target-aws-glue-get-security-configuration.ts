import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetSecurityConfigurationHandler } from '../routes'

export const xAmzTargetAwsGlueGetSecurityConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetSecurityConfiguration',
  postXAmzTargetAWSGlueGetSecurityConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
