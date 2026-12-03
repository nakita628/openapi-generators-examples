import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceUntagResourceHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.UntagResource',
  postXAmzTargetAWSInsightsIndexServiceUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
