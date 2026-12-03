import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824GetChangeTokenHandler } from '../routes'

export const xAmzTargetAwswaf20150824GetChangeTokenHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.GetChangeToken',
  postXAmzTargetAWSWAF20150824GetChangeTokenHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
