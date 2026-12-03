import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128GetWebACLHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128GetWebAclHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.GetWebACL',
  postXAmzTargetAWSWAFRegional20161128GetWebACLHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
