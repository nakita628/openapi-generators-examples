import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ResourceLimitExceededSchema, CreateEdgePackagingJobRequestSchema } from '../components'

export const xAmzTargetSageMakerCreateEdgePackagingJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateEdgePackagingJob',
  describeRoute({
    operationId: 'CreateEdgePackagingJob',
    description:
      'Starts a SageMaker Edge Manager model packaging job. Edge Manager will use the model artifacts from the Amazon Simple Storage Service bucket that you specify. After the model has been packaged, Amazon SageMaker saves the resulting artifacts to an S3 bucket that you specify.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ResourceLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceLimitExceededSchema)),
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
        'x-amz-target': Schema.Literal('SageMaker.CreateEdgePackagingJob'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateEdgePackagingJobRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
