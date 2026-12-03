import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundSchema,
  ListInferenceRecommendationsJobStepsResponseSchema,
  ListInferenceRecommendationsJobStepsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListInferenceRecommendationsJobStepsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobSteps',
  describeRoute({
    operationId: 'ListInferenceRecommendationsJobSteps',
    description:
      '<p>Returns a list of the subtasks for an Inference Recommender job.</p> <p>The supported subtasks are benchmarks, which evaluate the performance of your model on different instance types.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ListInferenceRecommendationsJobStepsResponseSchema),
            ),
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
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        MaxResults: Schema.optionalKey(Schema.String),
        NextToken: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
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
        'x-amz-target': Schema.Literal('SageMaker.ListInferenceRecommendationsJobSteps'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListInferenceRecommendationsJobStepsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
