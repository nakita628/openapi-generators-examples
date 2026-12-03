import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsGetActivityTaskHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsGetActivityTaskHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.GetActivityTask',
  postXAmzTargetAWSStepFunctionsGetActivityTaskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
