import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824GetWebACLHandler } from '../routes'

export const xAmzTargetAwswaf20150824GetWebAclHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.GetWebACL',
  postXAmzTargetAWSWAF20150824GetWebACLHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
