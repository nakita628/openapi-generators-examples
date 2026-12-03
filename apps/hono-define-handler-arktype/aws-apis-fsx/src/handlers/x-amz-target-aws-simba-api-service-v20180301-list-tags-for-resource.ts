import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301ListTagsForResourceHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.ListTagsForResource',
  postXAmzTargetAWSSimbaAPIServiceV20180301ListTagsForResourceHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
