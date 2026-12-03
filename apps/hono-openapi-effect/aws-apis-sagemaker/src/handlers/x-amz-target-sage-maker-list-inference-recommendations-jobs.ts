import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ListInferenceRecommendationsJobsResponseSchema,
  ListInferenceRecommendationsJobsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListInferenceRecommendationsJobsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobs',
  describeRoute({
    operationId: 'ListInferenceRecommendationsJobs',
    description: 'Lists recommendation jobs that satisfy various filters.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ListInferenceRecommendationsJobsResponseSchema),
            ),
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
        'x-amz-target': Schema.Literal('SageMaker.ListInferenceRecommendationsJobs'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListInferenceRecommendationsJobsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
