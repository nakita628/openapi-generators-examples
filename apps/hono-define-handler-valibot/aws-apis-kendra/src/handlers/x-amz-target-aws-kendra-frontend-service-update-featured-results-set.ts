import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceUpdateFeaturedResultsSetHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceUpdateFeaturedResultsSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.UpdateFeaturedResultsSet',
  postXAmzTargetAWSKendraFrontendServiceUpdateFeaturedResultsSetHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
