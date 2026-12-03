import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsDeleteStateMachineAliasHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsDeleteStateMachineAliasHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.DeleteStateMachineAlias',
  postXAmzTargetAWSStepFunctionsDeleteStateMachineAliasHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
