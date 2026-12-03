import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128UpdateWebACLHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128UpdateWebAclHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.UpdateWebACL',
  postXAmzTargetAWSWAFRegional20161128UpdateWebACLHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
