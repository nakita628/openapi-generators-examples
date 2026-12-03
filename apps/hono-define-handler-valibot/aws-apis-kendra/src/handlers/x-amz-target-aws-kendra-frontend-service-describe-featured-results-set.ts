import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceDescribeFeaturedResultsSetHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceDescribeFeaturedResultsSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.DescribeFeaturedResultsSet',
  postXAmzTargetAWSKendraFrontendServiceDescribeFeaturedResultsSetHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
