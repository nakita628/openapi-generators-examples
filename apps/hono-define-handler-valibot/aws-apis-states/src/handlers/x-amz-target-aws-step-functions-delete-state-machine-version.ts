import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsDeleteStateMachineVersionHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsDeleteStateMachineVersionHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.DeleteStateMachineVersion',
  postXAmzTargetAWSStepFunctionsDeleteStateMachineVersionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
