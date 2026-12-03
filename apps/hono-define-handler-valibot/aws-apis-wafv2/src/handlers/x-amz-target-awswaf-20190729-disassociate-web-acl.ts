import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729DisassociateWebACLHandler } from '../routes'

export const xAmzTargetAwswaf20190729DisassociateWebAclHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.DisassociateWebACL',
  postXAmzTargetAWSWAF20190729DisassociateWebACLHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
