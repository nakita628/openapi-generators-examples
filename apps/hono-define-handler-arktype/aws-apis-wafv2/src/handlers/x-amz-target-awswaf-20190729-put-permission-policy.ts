import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729PutPermissionPolicyHandler } from '../routes'

export const xAmzTargetAwswaf20190729PutPermissionPolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.PutPermissionPolicy',
  postXAmzTargetAWSWAF20190729PutPermissionPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
