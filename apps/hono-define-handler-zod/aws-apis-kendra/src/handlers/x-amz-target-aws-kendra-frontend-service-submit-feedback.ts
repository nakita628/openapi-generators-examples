import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceSubmitFeedbackHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceSubmitFeedbackHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.SubmitFeedback',
  postXAmzTargetAWSKendraFrontendServiceSubmitFeedbackHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
