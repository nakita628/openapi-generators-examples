import { Elysia } from 'elysia'
import {
  EntityIdSchema,
  EntityNameSchema,
  InternalServerExceptionSchema,
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UpdateBatchPredictionInputSchema,
  UpdateBatchPredictionOutputSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonml20141212UpdatebatchpredictionModel } from './model'

export const xAmzTargetAmazonml20141212Updatebatchprediction = new Elysia()
  .model({
    EntityId: EntityIdSchema,
    EntityName: EntityNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UpdateBatchPredictionInput: UpdateBatchPredictionInputSchema,
    UpdateBatchPredictionOutput: UpdateBatchPredictionOutputSchema,
  })
  .post('/#X-Amz-Target=AmazonML_20141212.UpdateBatchPrediction', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonml20141212UpdatebatchpredictionModel.UpdateBatchPredictionHeaders,
    body: 'UpdateBatchPredictionInput',
    response: {
      200: 'UpdateBatchPredictionOutput',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates the <code>BatchPredictionName</code> of a <code>BatchPrediction</code>.</p> <p>You can use the <code>GetBatchPrediction</code> operation to view the contents of the updated data element.</p>',
      operationId: 'UpdateBatchPrediction',
    },
  })
