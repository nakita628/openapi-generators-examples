import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsCreateStateMachineHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsCreateStateMachineHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.CreateStateMachine',
  postXAmzTargetAWSStepFunctionsCreateStateMachineHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
