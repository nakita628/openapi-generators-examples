import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsListStateMachinesHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsListStateMachinesHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.ListStateMachines',
  postXAmzTargetAWSStepFunctionsListStateMachinesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
