import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsUpdateStateMachineAliasHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsUpdateStateMachineAliasHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.UpdateStateMachineAlias',
  postXAmzTargetAWSStepFunctionsUpdateStateMachineAliasHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
