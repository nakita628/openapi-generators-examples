import { Hono } from 'hono'
import { postXAmzTargetAWSSupport20130415RefreshTrustedAdvisorCheckHandler } from '../routes'

export const xAmzTargetAwsSupport20130415RefreshTrustedAdvisorCheckHandler = new Hono().post(
  '/#X-Amz-Target=AWSSupport_20130415.RefreshTrustedAdvisorCheck',
  postXAmzTargetAWSSupport20130415RefreshTrustedAdvisorCheckHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
