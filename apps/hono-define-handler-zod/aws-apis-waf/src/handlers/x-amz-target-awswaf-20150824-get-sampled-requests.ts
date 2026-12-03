import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824GetSampledRequestsHandler } from '../routes'

export const xAmzTargetAwswaf20150824GetSampledRequestsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.GetSampledRequests',
  postXAmzTargetAWSWAF20150824GetSampledRequestsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
