import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsDescribeMapRunHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsDescribeMapRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.DescribeMapRun',
  postXAmzTargetAWSStepFunctionsDescribeMapRunHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
