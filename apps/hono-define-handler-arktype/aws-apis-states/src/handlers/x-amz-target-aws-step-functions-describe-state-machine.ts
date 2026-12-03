import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsDescribeStateMachineHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsDescribeStateMachineHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.DescribeStateMachine',
  postXAmzTargetAWSStepFunctionsDescribeStateMachineHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
