import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729DeletePermissionPolicyHandler } from '../routes'

export const xAmzTargetAwswaf20190729DeletePermissionPolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.DeletePermissionPolicy',
  postXAmzTargetAWSWAF20190729DeletePermissionPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
