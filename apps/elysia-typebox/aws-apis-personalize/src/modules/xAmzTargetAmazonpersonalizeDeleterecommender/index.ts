import { Elysia, t } from 'elysia'
import {
  ArnSchema,
  DeleteRecommenderRequestSchema,
  InvalidInputExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeDeleterecommenderModel } from './model'

export const xAmzTargetAmazonpersonalizeDeleterecommender = new Elysia()
  .model({
    Arn: ArnSchema,
    DeleteRecommenderRequest: DeleteRecommenderRequestSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.DeleteRecommender', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonpersonalizeDeleterecommenderModel.DeleteRecommenderHeaders,
    body: 'DeleteRecommenderRequest',
    response: {
      200: t.Void(),
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        'Deactivates and removes a recommender. A deleted recommender can no longer be specified in a <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_RS_GetRecommendations.html">GetRecommendations</a> request.',
      operationId: 'DeleteRecommender',
    },
  })
