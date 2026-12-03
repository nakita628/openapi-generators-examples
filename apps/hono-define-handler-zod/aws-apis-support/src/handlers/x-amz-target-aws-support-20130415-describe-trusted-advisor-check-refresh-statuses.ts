import { Hono } from 'hono'
import { postXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckRefreshStatusesHandler } from '../routes'

export const xAmzTargetAwsSupport20130415DescribeTrustedAdvisorCheckRefreshStatusesHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckRefreshStatuses',
    postXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckRefreshStatusesHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
