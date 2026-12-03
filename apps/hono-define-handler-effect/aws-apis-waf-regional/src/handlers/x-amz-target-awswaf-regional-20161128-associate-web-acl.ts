import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128AssociateWebACLHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128AssociateWebAclHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.AssociateWebACL',
  postXAmzTargetAWSWAFRegional20161128AssociateWebACLHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
