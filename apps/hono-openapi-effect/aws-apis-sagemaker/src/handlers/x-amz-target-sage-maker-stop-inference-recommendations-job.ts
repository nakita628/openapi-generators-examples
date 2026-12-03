import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ResourceNotFoundSchema, StopInferenceRecommendationsJobRequestSchema } from '../components'

export const xAmzTargetSageMakerStopInferenceRecommendationsJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StopInferenceRecommendationsJob',
  describeRoute({
    operationId: 'StopInferenceRecommendationsJob',
    description: 'Stops an Inference Recommender job.',
    responses: {
      '200': { description: 'Success' },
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
        'x-amz-target': Schema.Literal('SageMaker.StopInferenceRecommendationsJob'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(StopInferenceRecommendationsJobRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
