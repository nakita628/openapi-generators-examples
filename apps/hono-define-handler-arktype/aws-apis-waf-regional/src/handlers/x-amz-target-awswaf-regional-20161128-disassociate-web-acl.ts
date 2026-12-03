import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128DisassociateWebACLHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128DisassociateWebAclHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.DisassociateWebACL',
  postXAmzTargetAWSWAFRegional20161128DisassociateWebACLHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
