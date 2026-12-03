import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceListGroupsOlderThanOrderingIdHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceListGroupsOlderThanOrderingIdHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSKendraFrontendService.ListGroupsOlderThanOrderingId',
    postXAmzTargetAWSKendraFrontendServiceListGroupsOlderThanOrderingIdHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
