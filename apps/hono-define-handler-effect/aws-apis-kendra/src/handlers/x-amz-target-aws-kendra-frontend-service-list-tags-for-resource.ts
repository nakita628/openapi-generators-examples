import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceListTagsForResourceHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.ListTagsForResource',
  postXAmzTargetAWSKendraFrontendServiceListTagsForResourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
