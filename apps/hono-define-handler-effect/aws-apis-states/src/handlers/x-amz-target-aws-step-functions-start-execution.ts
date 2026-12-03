import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsStartExecutionHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsStartExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.StartExecution',
  postXAmzTargetAWSStepFunctionsStartExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
