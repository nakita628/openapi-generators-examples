import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsGetExecutionHistoryHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsGetExecutionHistoryHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.GetExecutionHistory',
  postXAmzTargetAWSStepFunctionsGetExecutionHistoryHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
