import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729CreateWebACLHandler } from '../routes'

export const xAmzTargetAwswaf20190729CreateWebAclHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.CreateWebACL',
  postXAmzTargetAWSWAF20190729CreateWebACLHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
