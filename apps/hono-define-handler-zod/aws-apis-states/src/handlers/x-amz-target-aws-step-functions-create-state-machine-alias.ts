import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsCreateStateMachineAliasHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsCreateStateMachineAliasHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.CreateStateMachineAlias',
  postXAmzTargetAWSStepFunctionsCreateStateMachineAliasHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
