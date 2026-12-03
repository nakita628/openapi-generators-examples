import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeStateMachineInputSchema } from '../components'

export const xAmzTargetAwsStepFunctionsDescribeStateMachineHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.DescribeStateMachine',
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
      'x-amz-target': "'AWSStepFunctions.DescribeStateMachine'",
    }),
  ),
  sValidator('json', DescribeStateMachineInputSchema),
  (c) => { throw new Error('Not implemented') },
)
