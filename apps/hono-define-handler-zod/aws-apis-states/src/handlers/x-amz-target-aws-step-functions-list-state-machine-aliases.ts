import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsListStateMachineAliasesHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsListStateMachineAliasesHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.ListStateMachineAliases',
  postXAmzTargetAWSStepFunctionsListStateMachineAliasesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
