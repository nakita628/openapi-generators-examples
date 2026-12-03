import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsStartSyncExecutionHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsStartSyncExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.StartSyncExecution',
  postXAmzTargetAWSStepFunctionsStartSyncExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
