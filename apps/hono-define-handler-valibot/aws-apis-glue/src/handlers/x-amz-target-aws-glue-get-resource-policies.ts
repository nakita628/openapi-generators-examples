import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetResourcePoliciesHandler } from '../routes'

export const xAmzTargetAwsGlueGetResourcePoliciesHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetResourcePolicies',
  postXAmzTargetAWSGlueGetResourcePoliciesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
