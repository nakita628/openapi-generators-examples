import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128GetSampledRequestsHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128GetSampledRequestsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.GetSampledRequests',
  postXAmzTargetAWSWAFRegional20161128GetSampledRequestsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
