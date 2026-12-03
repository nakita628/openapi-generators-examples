import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729GetWebACLForResourceHandler } from '../routes'

export const xAmzTargetAwswaf20190729GetWebAclForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.GetWebACLForResource',
  postXAmzTargetAWSWAF20190729GetWebACLForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
