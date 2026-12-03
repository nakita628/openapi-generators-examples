import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidTokenSchema,
  TaskDoesNotExistSchema,
  TaskTimedOutSchema,
  SendTaskSuccessOutputSchema,
  SendTaskSuccessInputSchema,
  InvalidOutputSchema,
} from '../components'

export const xAmzTargetAwsStepFunctionsSendTaskSuccessHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.SendTaskSuccess',
  describeRoute({
    operationId: 'SendTaskSuccess',
    description:
      'Used by activity workers and task states using the <a href="https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-wait-token">callback</a> pattern to report that the task identified by the <code>taskToken</code> completed successfully.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SendTaskSuccessOutputSchema)),
          },
        },
      },
      '480': {
        description: 'TaskDoesNotExist',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TaskDoesNotExistSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidOutput',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidOutputSchema)) },
        },
      },
      '482': {
        description: 'InvalidToken',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidTokenSchema)) },
        },
      },
      '483': {
        description: 'TaskTimedOut',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(TaskTimedOutSchema)) },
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
        'x-amz-target': Schema.Literal('AWSStepFunctions.SendTaskSuccess'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(SendTaskSuccessInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
