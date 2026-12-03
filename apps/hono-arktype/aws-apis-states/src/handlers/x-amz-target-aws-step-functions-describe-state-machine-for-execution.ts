import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeStateMachineForExecutionInputSchema } from '../components'

export const xAmzTargetAwsStepFunctionsDescribeStateMachineForExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.DescribeStateMachineForExecution',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSStepFunctions.DescribeStateMachineForExecution'",
    }),
  ),
  sValidator('json', DescribeStateMachineForExecutionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
