import { Hono } from 'hono'
import { postXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckResultHandler } from '../routes'

export const xAmzTargetAwsSupport20130415DescribeTrustedAdvisorCheckResultHandler = new Hono().post(
  '/#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckResult',
  postXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckResultHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
