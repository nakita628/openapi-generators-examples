import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceBatchDeleteFeaturedResultsSetHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceBatchDeleteFeaturedResultsSetHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSKendraFrontendService.BatchDeleteFeaturedResultsSet',
    postXAmzTargetAWSKendraFrontendServiceBatchDeleteFeaturedResultsSetHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
