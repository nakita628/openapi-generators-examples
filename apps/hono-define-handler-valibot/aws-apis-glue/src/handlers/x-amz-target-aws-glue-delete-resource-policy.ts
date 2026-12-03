import { Hono } from 'hono'
import { postXAmzTargetAWSGlueDeleteResourcePolicyHandler } from '../routes'

export const xAmzTargetAwsGlueDeleteResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteResourcePolicy',
  postXAmzTargetAWSGlueDeleteResourcePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
