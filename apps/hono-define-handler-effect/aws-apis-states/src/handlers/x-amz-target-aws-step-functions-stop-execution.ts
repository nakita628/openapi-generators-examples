import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsStopExecutionHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsStopExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.StopExecution',
  postXAmzTargetAWSStepFunctionsStopExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
