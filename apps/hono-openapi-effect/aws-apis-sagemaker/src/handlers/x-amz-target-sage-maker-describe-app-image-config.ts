import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundSchema,
  DescribeAppImageConfigResponseSchema,
  DescribeAppImageConfigRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeAppImageConfigHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeAppImageConfig',
  describeRoute({
    operationId: 'DescribeAppImageConfig',
    description: 'Describes an AppImageConfig.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeAppImageConfigResponseSchema)),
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
        'x-amz-target': Schema.Literal('SageMaker.DescribeAppImageConfig'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeAppImageConfigRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
