import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidArnSchema,
  ExecutionDoesNotExistSchema,
  DescribeStateMachineForExecutionOutputSchema,
  DescribeStateMachineForExecutionInputSchema,
} from '../components'

export const xAmzTargetAwsStepFunctionsDescribeStateMachineForExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.DescribeStateMachineForExecution',
  describeRoute({
    operationId: 'DescribeStateMachineForExecution',
    description:
      "<p>Provides information about a state machine's definition, its execution role ARN, and configuration. If a Map Run dispatched the execution, this action returns the Map Run Amazon Resource Name (ARN) in the response. The state machine returned is the state machine associated with the Map Run.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note> <p>This API action is not supported by <code>EXPRESS</code> state machines.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeStateMachineForExecutionOutputSchema) },
        },
      },
      '480': {
        description: 'ExecutionDoesNotExist',
        content: { 'application/json': { schema: resolver(ExecutionDoesNotExistSchema) } },
      },
      '481': {
        description: 'InvalidArn',
        content: { 'application/json': { schema: resolver(InvalidArnSchema) } },
      },
    },
  }),
  validator(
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
  validator('json', DescribeStateMachineForExecutionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
