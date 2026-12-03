import { Hono } from 'hono'
import { postXAmzTargetAWSGlueCreateSecurityConfigurationHandler } from '../routes'

export const xAmzTargetAwsGlueCreateSecurityConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CreateSecurityConfiguration',
  postXAmzTargetAWSGlueCreateSecurityConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
