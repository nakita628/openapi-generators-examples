import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729GetWebACLHandler } from '../routes'

export const xAmzTargetAwswaf20190729GetWebAclHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.GetWebACL',
  postXAmzTargetAWSWAF20190729GetWebACLHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
