import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824ListWebACLsHandler } from '../routes'

export const xAmzTargetAwswaf20150824ListWebAcLsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.ListWebACLs',
  postXAmzTargetAWSWAF20150824ListWebACLsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
