import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729DeleteWebACLHandler } from '../routes'

export const xAmzTargetAwswaf20190729DeleteWebAclHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.DeleteWebACL',
  postXAmzTargetAWSWAF20190729DeleteWebACLHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
