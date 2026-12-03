import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceInUseExceptionSchema,
  UpdateRecommenderResponseSchema,
  UpdateRecommenderRequestSchema,
} from '../components'

export const xAmzTargetAmazonPersonalizeUpdateRecommenderHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.UpdateRecommender',
  describeRoute({
    operationId: 'UpdateRecommender',
    description: 'Updates the recommender to modify the recommender configuration.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateRecommenderResponseSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonPersonalize.UpdateRecommender'",
    }),
  ),
  validator('json', UpdateRecommenderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
