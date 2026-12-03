import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsListExecutionsHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsListExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.ListExecutions',
  postXAmzTargetAWSStepFunctionsListExecutionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
