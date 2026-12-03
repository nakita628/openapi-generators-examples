import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsSendTaskFailureHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsSendTaskFailureHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.SendTaskFailure',
  postXAmzTargetAWSStepFunctionsSendTaskFailureHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
