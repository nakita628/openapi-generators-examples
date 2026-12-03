import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824GetChangeTokenStatusHandler } from '../routes'

export const xAmzTargetAwswaf20150824GetChangeTokenStatusHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.GetChangeTokenStatus',
  postXAmzTargetAWSWAF20150824GetChangeTokenStatusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
