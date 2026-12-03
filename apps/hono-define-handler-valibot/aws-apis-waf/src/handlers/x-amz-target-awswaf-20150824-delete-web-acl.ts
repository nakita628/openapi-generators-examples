import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824DeleteWebACLHandler } from '../routes'

export const xAmzTargetAwswaf20150824DeleteWebAclHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.DeleteWebACL',
  postXAmzTargetAWSWAF20150824DeleteWebACLHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
