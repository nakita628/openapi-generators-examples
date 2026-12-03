import { Hono } from 'hono'
import { postXAmzTargetAWSGlueDeleteSecurityConfigurationHandler } from '../routes'

export const xAmzTargetAwsGlueDeleteSecurityConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteSecurityConfiguration',
  postXAmzTargetAWSGlueDeleteSecurityConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
