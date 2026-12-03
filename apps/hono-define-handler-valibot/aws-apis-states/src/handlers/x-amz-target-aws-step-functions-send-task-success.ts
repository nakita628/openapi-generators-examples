import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsSendTaskSuccessHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsSendTaskSuccessHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.SendTaskSuccess',
  postXAmzTargetAWSStepFunctionsSendTaskSuccessHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
