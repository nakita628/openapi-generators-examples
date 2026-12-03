import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsDescribeStateMachineAliasHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsDescribeStateMachineAliasHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.DescribeStateMachineAlias',
  postXAmzTargetAWSStepFunctionsDescribeStateMachineAliasHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
