import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsListMapRunsHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsListMapRunsHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.ListMapRuns',
  postXAmzTargetAWSStepFunctionsListMapRunsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
