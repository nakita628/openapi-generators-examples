import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  EntityNameSchema,
  ModelCardArnSchema,
  ModelCardContentSchema,
  ModelCardStatusSchema,
  ResourceLimitExceededSchema,
  ResourceNotFoundSchema,
  UpdateModelCardRequestSchema,
  UpdateModelCardResponseSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerUpdatemodelcardModel } from './model'

export const xAmzTargetSagemakerUpdatemodelcard = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    EntityName: EntityNameSchema,
    ModelCardArn: ModelCardArnSchema,
    ModelCardContent: ModelCardContentSchema,
    ModelCardStatus: ModelCardStatusSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    UpdateModelCardRequest: UpdateModelCardRequestSchema,
    UpdateModelCardResponse: UpdateModelCardResponseSchema,
  })
  .post('/#X-Amz-Target=SageMaker.UpdateModelCard', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerUpdatemodelcardModel.UpdateModelCardHeaders,
    body: 'UpdateModelCardRequest',
    response: {
      200: 'UpdateModelCardResponse',
      480: 'ResourceNotFound',
      481: 'ResourceLimitExceeded',
      482: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        '<p>Update an Amazon SageMaker Model Card.</p> <important> <p>You cannot update both model card content and model card status in a single call.</p> </important>',
      operationId: 'UpdateModelCard',
    },
  })
