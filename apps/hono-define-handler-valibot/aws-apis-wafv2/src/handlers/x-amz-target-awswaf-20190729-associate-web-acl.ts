import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729AssociateWebACLHandler } from '../routes'

export const xAmzTargetAwswaf20190729AssociateWebAclHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.AssociateWebACL',
  postXAmzTargetAWSWAF20190729AssociateWebACLHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
