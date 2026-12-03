import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301TagResourceHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.TagResource',
  postXAmzTargetAWSSimbaAPIServiceV20180301TagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
