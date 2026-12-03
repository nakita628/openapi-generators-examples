import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301UntagResourceHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.UntagResource',
  postXAmzTargetAWSSimbaAPIServiceV20180301UntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
