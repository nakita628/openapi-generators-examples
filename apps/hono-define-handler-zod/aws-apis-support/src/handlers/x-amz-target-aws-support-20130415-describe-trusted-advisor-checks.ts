import { Hono } from 'hono'
import { postXAmzTargetAWSSupport20130415DescribeTrustedAdvisorChecksHandler } from '../routes'

export const xAmzTargetAwsSupport20130415DescribeTrustedAdvisorChecksHandler = new Hono().post(
  '/#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorChecks',
  postXAmzTargetAWSSupport20130415DescribeTrustedAdvisorChecksHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
