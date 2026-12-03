import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128DeleteWebACLHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128DeleteWebAclHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.DeleteWebACL',
  postXAmzTargetAWSWAFRegional20161128DeleteWebACLHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
