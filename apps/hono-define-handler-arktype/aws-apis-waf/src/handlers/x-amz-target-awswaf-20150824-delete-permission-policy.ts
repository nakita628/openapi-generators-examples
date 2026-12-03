import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824DeletePermissionPolicyHandler } from '../routes'

export const xAmzTargetAwswaf20150824DeletePermissionPolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.DeletePermissionPolicy',
  postXAmzTargetAWSWAF20150824DeletePermissionPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
