import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DescribeImportOutputSchema,
  DescribeImportInputSchema,
  ImportNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810DescribeImportHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DescribeImport',
  describeRoute({
    operationId: 'DescribeImport',
    description: ' Represents the properties of the import. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeImportOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ImportNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ImportNotFoundExceptionSchema)),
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
        'x-amz-target': Schema.Literal('DynamoDB_20120810.DescribeImport'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeImportInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
