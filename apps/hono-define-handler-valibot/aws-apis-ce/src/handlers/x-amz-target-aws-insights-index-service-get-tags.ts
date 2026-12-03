import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceGetTagsHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceGetTagsHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetTags',
  postXAmzTargetAWSInsightsIndexServiceGetTagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
