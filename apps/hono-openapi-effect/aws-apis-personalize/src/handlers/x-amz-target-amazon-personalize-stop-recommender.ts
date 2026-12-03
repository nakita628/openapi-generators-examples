import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceInUseExceptionSchema,
  StopRecommenderResponseSchema,
  StopRecommenderRequestSchema,
} from '../components'

export const xAmzTargetAmazonPersonalizeStopRecommenderHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.StopRecommender',
  describeRoute({
    operationId: 'StopRecommender',
    description:
      'Stops a recommender that is ACTIVE. Stopping a recommender halts billing and automatic retraining for the recommender.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StopRecommenderResponseSchema)),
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
      '482': {
        description: 'ResourceInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceInUseExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AmazonPersonalize.StopRecommender'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(StopRecommenderRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
