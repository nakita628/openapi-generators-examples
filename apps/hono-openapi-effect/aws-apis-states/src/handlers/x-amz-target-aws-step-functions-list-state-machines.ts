import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidTokenSchema,
  ListStateMachinesOutputSchema,
  ListStateMachinesInputSchema,
} from '../components'

export const xAmzTargetAwsStepFunctionsListStateMachinesHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.ListStateMachines',
  describeRoute({
    operationId: 'ListStateMachines',
    description:
      '<p>Lists the existing state machines.</p> <p>If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListStateMachinesOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidToken',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidTokenSchema)) },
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
        'x-amz-target': Schema.Literal('AWSStepFunctions.ListStateMachines'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListStateMachinesInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
