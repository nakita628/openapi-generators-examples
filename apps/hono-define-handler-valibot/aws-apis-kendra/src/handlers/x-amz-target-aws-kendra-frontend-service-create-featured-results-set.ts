import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceCreateFeaturedResultsSetHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceCreateFeaturedResultsSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.CreateFeaturedResultsSet',
  postXAmzTargetAWSKendraFrontendServiceCreateFeaturedResultsSetHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
