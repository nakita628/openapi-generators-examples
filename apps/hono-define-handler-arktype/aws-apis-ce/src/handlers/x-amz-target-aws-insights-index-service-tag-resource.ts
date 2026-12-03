import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceTagResourceHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.TagResource',
  postXAmzTargetAWSInsightsIndexServiceTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
