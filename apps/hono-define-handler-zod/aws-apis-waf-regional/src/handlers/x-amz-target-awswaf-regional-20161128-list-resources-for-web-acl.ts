import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128ListResourcesForWebACLHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128ListResourcesForWebAclHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.ListResourcesForWebACL',
  postXAmzTargetAWSWAFRegional20161128ListResourcesForWebACLHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
