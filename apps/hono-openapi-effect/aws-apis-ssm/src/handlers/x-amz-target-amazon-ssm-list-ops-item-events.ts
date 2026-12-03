import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  OpsItemNotFoundExceptionSchema,
  OpsItemLimitExceededExceptionSchema,
  OpsItemInvalidParameterExceptionSchema,
  ListOpsItemEventsResponseSchema,
  ListOpsItemEventsRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmListOpsItemEventsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListOpsItemEvents',
  describeRoute({
    operationId: 'ListOpsItemEvents',
    description:
      'Returns a list of all OpsItem events in the current Amazon Web Services Region and Amazon Web Services account. You can limit the results to events associated with specific OpsItems by specifying a filter.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListOpsItemEventsResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
      '481': {
        description: 'OpsItemNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OpsItemNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'OpsItemLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OpsItemLimitExceededExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'OpsItemInvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OpsItemInvalidParameterExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        MaxResults: Schema.optionalKey(Schema.String),
        NextToken: Schema.optionalKey(Schema.String),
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
        'x-amz-target': Schema.Literal('AmazonSSM.ListOpsItemEvents'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListOpsItemEventsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
