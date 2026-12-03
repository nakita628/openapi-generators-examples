import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128GetWebACLForResourceHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128GetWebAclForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.GetWebACLForResource',
  postXAmzTargetAWSWAFRegional20161128GetWebACLForResourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
