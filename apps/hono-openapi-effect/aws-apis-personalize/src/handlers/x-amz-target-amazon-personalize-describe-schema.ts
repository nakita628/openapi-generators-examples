import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeSchemaResponseSchema,
  DescribeSchemaRequestSchema,
} from '../components'

export const xAmzTargetAmazonPersonalizeDescribeSchemaHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeSchema',
  describeRoute({
    operationId: 'DescribeSchema',
    description:
      'Describes a schema. For more information on schemas, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSchema.html">CreateSchema</a>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeSchemaResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidInputException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInputExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AmazonPersonalize.DescribeSchema'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeSchemaRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
