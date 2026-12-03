import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DescribeStateMachineForExecutionOutputSchema),
            ),
          },
        },
      },
      '480': {
        description: 'ExecutionDoesNotExist',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ExecutionDoesNotExistSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidArn',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidArnSchema)) },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('AWSStepFunctions.DescribeStateMachineForExecution'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeStateMachineForExecutionInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
