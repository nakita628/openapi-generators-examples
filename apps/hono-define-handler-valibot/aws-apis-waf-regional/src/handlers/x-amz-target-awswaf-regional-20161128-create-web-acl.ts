import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128CreateWebACLHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128CreateWebAclHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.CreateWebACL',
  postXAmzTargetAWSWAFRegional20161128CreateWebACLHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
