import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalExceptionSchema,
  ListReplaysResponseSchema,
  ListReplaysRequestSchema,
} from '../components'

export const xAmzTargetAwsEventsListReplaysHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ListReplays',
  describeRoute({
    operationId: 'ListReplays',
    description:
      'Lists your replays. You can either list all the replays or you can provide a prefix to match to the replay names. Filter parameters are exclusive.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListReplaysResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InternalException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalExceptionSchema)),
          },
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
        'x-amz-target': Schema.Literal('AWSEvents.ListReplays'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListReplaysRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
