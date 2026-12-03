import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsUpdateStateMachineHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsUpdateStateMachineHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.UpdateStateMachine',
  postXAmzTargetAWSStepFunctionsUpdateStateMachineHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
