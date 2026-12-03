import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidArnSchema,
  StateMachineTypeNotSupportedSchema,
  ValidationExceptionSchema,
  ResourceNotFoundSchema,
  StateMachineDoesNotExistSchema,
  InvalidTokenSchema,
  ListExecutionsOutputSchema,
  ListExecutionsInputSchema,
} from '../components'

export const xAmzTargetAwsStepFunctionsListExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.ListExecutions',
  describeRoute({
    operationId: 'ListExecutions',
    description:
      '<p>Lists all executions of a state machine or a Map Run. You can list all executions related to a state machine by specifying a state machine Amazon Resource Name (ARN), or those related to a Map Run by specifying a Map Run ARN.</p> <p>You can also provide a state machine <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-alias.html">alias</a> ARN or <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-version.html">version</a> ARN to list the executions associated with a specific alias or version.</p> <p>Results are sorted by time, with the most recent execution first.</p> <p>If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note> <p>This API action is not supported by <code>EXPRESS</code> state machines.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListExecutionsOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidArn',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidArnSchema)) },
        },
      },
      '481': {
        description: 'InvalidToken',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidTokenSchema)) },
        },
      },
      '482': {
        description: 'StateMachineDoesNotExist',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StateMachineDoesNotExistSchema)),
          },
        },
      },
      '483': {
        description: 'StateMachineTypeNotSupported',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StateMachineTypeNotSupportedSchema)),
          },
        },
      },
      '484': {
        description: 'ValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ResourceNotFound',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        maxResults: Schema.optionalKey(Schema.String),
        nextToken: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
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
        'x-amz-target': Schema.Literal('AWSStepFunctions.ListExecutions'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListExecutionsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
