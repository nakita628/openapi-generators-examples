import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  LimitExceededExceptionSchema,
  DescribeExportOutputSchema,
  DescribeExportInputSchema,
  ExportNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810DescribeExportHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DescribeExport',
  describeRoute({
    operationId: 'DescribeExport',
    description: 'Describes an existing table export.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeExportOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ExportNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ExportNotFoundExceptionSchema)),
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
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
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
        'x-amz-target': Schema.Literal('DynamoDB_20120810.DescribeExport'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeExportInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
