import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceListIndicesHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceListIndicesHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.ListIndices',
  postXAmzTargetAWSKendraFrontendServiceListIndicesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
