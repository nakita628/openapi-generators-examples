import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundSchema,
  DescribeProcessingJobResponseSchema,
  DescribeProcessingJobRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeProcessingJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeProcessingJob',
  describeRoute({
    operationId: 'DescribeProcessingJob',
    description: 'Returns a description of a processing job.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeProcessingJobResponseSchema)),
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
        'x-amz-target': Schema.Literal('SageMaker.DescribeProcessingJob'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeProcessingJobRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
