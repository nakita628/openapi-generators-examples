import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsDescribeActivityHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsDescribeActivityHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.DescribeActivity',
  postXAmzTargetAWSStepFunctionsDescribeActivityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
