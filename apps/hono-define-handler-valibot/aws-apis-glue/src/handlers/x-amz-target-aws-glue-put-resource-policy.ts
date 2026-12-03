import { Hono } from 'hono'
import { postXAmzTargetAWSGluePutResourcePolicyHandler } from '../routes'

export const xAmzTargetAwsGluePutResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.PutResourcePolicy',
  postXAmzTargetAWSGluePutResourcePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
