import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729ListIPSetsHandler } from '../routes'

export const xAmzTargetAwswaf20190729ListIpSetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.ListIPSets',
  postXAmzTargetAWSWAF20190729ListIPSetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
