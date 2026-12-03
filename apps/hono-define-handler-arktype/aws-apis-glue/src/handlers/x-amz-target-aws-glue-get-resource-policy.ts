import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetResourcePolicyHandler } from '../routes'

export const xAmzTargetAwsGlueGetResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetResourcePolicy',
  postXAmzTargetAWSGlueGetResourcePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
