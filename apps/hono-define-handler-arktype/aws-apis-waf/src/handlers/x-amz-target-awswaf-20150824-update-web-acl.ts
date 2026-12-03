import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824UpdateWebACLHandler } from '../routes'

export const xAmzTargetAwswaf20150824UpdateWebAclHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.UpdateWebACL',
  postXAmzTargetAWSWAF20150824UpdateWebACLHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
