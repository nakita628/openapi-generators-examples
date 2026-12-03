import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729GetSampledRequestsHandler } from '../routes'

export const xAmzTargetAwswaf20190729GetSampledRequestsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.GetSampledRequests',
  postXAmzTargetAWSWAF20190729GetSampledRequestsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
