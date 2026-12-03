import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729ListResourcesForWebACLHandler } from '../routes'

export const xAmzTargetAwswaf20190729ListResourcesForWebAclHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.ListResourcesForWebACL',
  postXAmzTargetAWSWAF20190729ListResourcesForWebACLHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
