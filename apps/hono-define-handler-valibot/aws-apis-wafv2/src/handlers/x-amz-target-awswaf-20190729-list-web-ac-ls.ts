import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729ListWebACLsHandler } from '../routes'

export const xAmzTargetAwswaf20190729ListWebAcLsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.ListWebACLs',
  postXAmzTargetAWSWAF20190729ListWebACLsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
