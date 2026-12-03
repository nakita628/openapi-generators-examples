import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824PutPermissionPolicyHandler } from '../routes'

export const xAmzTargetAwswaf20150824PutPermissionPolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.PutPermissionPolicy',
  postXAmzTargetAWSWAF20150824PutPermissionPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
