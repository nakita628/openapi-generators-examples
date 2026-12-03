import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824CreateWebACLHandler } from '../routes'

export const xAmzTargetAwswaf20150824CreateWebAclHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.CreateWebACL',
  postXAmzTargetAWSWAF20150824CreateWebACLHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
