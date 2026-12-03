import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidArnSchema,
  ValidationExceptionSchema,
  InvalidTokenSchema,
  ListStateMachineVersionsOutputSchema,
  ListStateMachineVersionsInputSchema,
} from '../components'

export const xAmzTargetAwsStepFunctionsListStateMachineVersionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.ListStateMachineVersions',
  describeRoute({
    operationId: 'ListStateMachineVersions',
    description:
      '<p>Lists <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-version.html">versions</a> for the specified state machine Amazon Resource Name (ARN).</p> <p>The results are sorted in descending order of the version creation time.</p> <p>If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.</p> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a>PublishStateMachineVersion</a> </p> </li> <li> <p> <a>DeleteStateMachineVersion</a> </p> </li> </ul>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListStateMachineVersionsOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidArn',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidArnSchema)) },
        },
      },
      '482': {
        description: 'InvalidToken',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidTokenSchema)) },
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
        'x-amz-target': Schema.Literal('AWSStepFunctions.ListStateMachineVersions'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListStateMachineVersionsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
