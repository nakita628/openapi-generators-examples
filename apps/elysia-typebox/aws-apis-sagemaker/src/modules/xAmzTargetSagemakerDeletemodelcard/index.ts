import { Elysia, t } from 'elysia'
import {
  ConflictExceptionSchema,
  DeleteModelCardRequestSchema,
  EntityNameSchema,
  ResourceNotFoundSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeletemodelcardModel } from './model'

export const xAmzTargetSagemakerDeletemodelcard = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    DeleteModelCardRequest: DeleteModelCardRequestSchema,
    EntityName: EntityNameSchema,
    ResourceNotFound: ResourceNotFoundSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteModelCard', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeletemodelcardModel.DeleteModelCardHeaders,
    body: 'DeleteModelCardRequest',
    response: { 200: t.Void(), 480: 'ResourceNotFound', 481: 'ConflictException' },
    detail: {
      tags: [],
      description: 'Deletes an Amazon SageMaker Model Card.',
      operationId: 'DeleteModelCard',
    },
  })
