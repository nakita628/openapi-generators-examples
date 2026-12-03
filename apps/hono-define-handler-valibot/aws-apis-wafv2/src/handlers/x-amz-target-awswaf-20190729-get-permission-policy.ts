import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729GetPermissionPolicyHandler } from '../routes'

export const xAmzTargetAwswaf20190729GetPermissionPolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.GetPermissionPolicy',
  postXAmzTargetAWSWAF20190729GetPermissionPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
