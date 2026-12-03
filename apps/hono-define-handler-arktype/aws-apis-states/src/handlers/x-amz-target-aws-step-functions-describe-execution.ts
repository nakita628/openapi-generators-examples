import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsDescribeExecutionHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsDescribeExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.DescribeExecution',
  postXAmzTargetAWSStepFunctionsDescribeExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
