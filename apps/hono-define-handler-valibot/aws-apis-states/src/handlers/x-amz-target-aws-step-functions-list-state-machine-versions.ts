import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsListStateMachineVersionsHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsListStateMachineVersionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.ListStateMachineVersions',
  postXAmzTargetAWSStepFunctionsListStateMachineVersionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
