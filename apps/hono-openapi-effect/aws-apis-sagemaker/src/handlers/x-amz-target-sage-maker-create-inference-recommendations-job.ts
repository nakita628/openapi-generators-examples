import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceLimitExceededSchema,
  ResourceInUseSchema,
  CreateInferenceRecommendationsJobResponseSchema,
  CreateInferenceRecommendationsJobRequestSchema,
} from '../components'

export const xAmzTargetSageMakerCreateInferenceRecommendationsJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateInferenceRecommendationsJob',
  describeRoute({
    operationId: 'CreateInferenceRecommendationsJob',
    description:
      'Starts a recommendation job. You can create either an instance recommendation or load test job.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(CreateInferenceRecommendationsJobResponseSchema),
            ),
          },
        },
      },
      '480': {
        description: 'ResourceInUse',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ResourceInUseSchema)) },
        },
      },
      '481': {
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
        'x-amz-target': Schema.Literal('SageMaker.CreateInferenceRecommendationsJob'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateInferenceRecommendationsJobRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
