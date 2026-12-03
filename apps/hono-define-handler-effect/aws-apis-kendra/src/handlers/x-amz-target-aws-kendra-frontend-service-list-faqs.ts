import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceListFaqsHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceListFaqsHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.ListFaqs',
  postXAmzTargetAWSKendraFrontendServiceListFaqsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
