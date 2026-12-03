import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsDescribeStateMachineForExecutionHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsDescribeStateMachineForExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.DescribeStateMachineForExecution',
  postXAmzTargetAWSStepFunctionsDescribeStateMachineForExecutionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
