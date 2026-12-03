import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceListTagsForResourceHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.ListTagsForResource',
  postXAmzTargetAWSInsightsIndexServiceListTagsForResourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
