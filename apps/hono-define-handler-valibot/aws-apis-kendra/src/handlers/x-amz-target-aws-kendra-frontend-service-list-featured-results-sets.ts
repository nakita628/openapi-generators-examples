import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceListFeaturedResultsSetsHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceListFeaturedResultsSetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.ListFeaturedResultsSets',
  postXAmzTargetAWSKendraFrontendServiceListFeaturedResultsSetsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
