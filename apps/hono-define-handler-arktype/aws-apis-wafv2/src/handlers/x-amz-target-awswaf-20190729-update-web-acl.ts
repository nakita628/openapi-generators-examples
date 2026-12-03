import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729UpdateWebACLHandler } from '../routes'

export const xAmzTargetAwswaf20190729UpdateWebAclHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.UpdateWebACL',
  postXAmzTargetAWSWAF20190729UpdateWebACLHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
