import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  LimitExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  ImportTableOutputSchema,
  ImportTableInputSchema,
  ImportConflictExceptionSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810ImportTableHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.ImportTable',
  describeRoute({
    operationId: 'ImportTable',
    description: ' Imports table data from an S3 bucket. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ImportTableOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceInUseExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ImportConflictException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ImportConflictExceptionSchema)),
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
        'x-amz-target': Schema.Literal('DynamoDB_20120810.ImportTable'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ImportTableInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
