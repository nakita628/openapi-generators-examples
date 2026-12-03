import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824ListIPSetsHandler } from '../routes'

export const xAmzTargetAwswaf20150824ListIpSetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.ListIPSets',
  postXAmzTargetAWSWAF20150824ListIPSetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
