import { Elysia } from 'elysia'
import {
  ArnSchema,
  InvalidInputExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StopRecommenderRequestSchema,
  StopRecommenderResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeStoprecommenderModel } from './model'

export const xAmzTargetAmazonpersonalizeStoprecommender = new Elysia()
  .model({
    Arn: ArnSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StopRecommenderRequest: StopRecommenderRequestSchema,
    StopRecommenderResponse: StopRecommenderResponseSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.StopRecommender', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonpersonalizeStoprecommenderModel.StopRecommenderHeaders,
    body: 'StopRecommenderRequest',
    response: {
      200: 'StopRecommenderResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        'Stops a recommender that is ACTIVE. Stopping a recommender halts billing and automatic retraining for the recommender.',
      operationId: 'StopRecommender',
    },
  })
