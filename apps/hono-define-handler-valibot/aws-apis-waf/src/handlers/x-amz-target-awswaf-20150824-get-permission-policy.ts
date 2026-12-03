import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824GetPermissionPolicyHandler } from '../routes'

export const xAmzTargetAwswaf20150824GetPermissionPolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.GetPermissionPolicy',
  postXAmzTargetAWSWAF20150824GetPermissionPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
