import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundSchema,
  DescribeModelCardResponseSchema,
  DescribeModelCardRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeModelCardHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeModelCard',
  describeRoute({
    operationId: 'DescribeModelCard',
    description:
      'Describes the content, creation time, and security configuration of an Amazon SageMaker Model Card.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeModelCardResponseSchema)),
          },
        },
      },
      '480': {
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
        'x-amz-target': Schema.Literal('SageMaker.DescribeModelCard'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeModelCardRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
