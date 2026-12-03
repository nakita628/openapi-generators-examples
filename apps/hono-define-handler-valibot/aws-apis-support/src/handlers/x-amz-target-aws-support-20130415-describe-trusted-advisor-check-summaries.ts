import { Hono } from 'hono'
import { postXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckSummariesHandler } from '../routes'

export const xAmzTargetAwsSupport20130415DescribeTrustedAdvisorCheckSummariesHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries',
    postXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckSummariesHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
