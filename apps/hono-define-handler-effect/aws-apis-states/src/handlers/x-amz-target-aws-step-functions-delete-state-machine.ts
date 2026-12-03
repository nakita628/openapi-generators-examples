import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsDeleteStateMachineHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsDeleteStateMachineHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.DeleteStateMachine',
  postXAmzTargetAWSStepFunctionsDeleteStateMachineHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
