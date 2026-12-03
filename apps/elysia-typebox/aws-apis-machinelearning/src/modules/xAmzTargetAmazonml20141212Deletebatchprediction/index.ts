import { Elysia } from 'elysia'
import {
  DeleteBatchPredictionInputSchema,
  DeleteBatchPredictionOutputSchema,
  EntityIdSchema,
  InternalServerExceptionSchema,
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonml20141212DeletebatchpredictionModel } from './model'

export const xAmzTargetAmazonml20141212Deletebatchprediction = new Elysia()
  .model({
    DeleteBatchPredictionInput: DeleteBatchPredictionInputSchema,
    DeleteBatchPredictionOutput: DeleteBatchPredictionOutputSchema,
    EntityId: EntityIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonML_20141212.DeleteBatchPrediction', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonml20141212DeletebatchpredictionModel.DeleteBatchPredictionHeaders,
    body: 'DeleteBatchPredictionInput',
    response: {
      200: 'DeleteBatchPredictionOutput',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Assigns the DELETED status to a <code>BatchPrediction</code>, rendering it unusable.</p> <p>After using the <code>DeleteBatchPrediction</code> operation, you can use the <a>GetBatchPrediction</a> operation to verify that the status of the <code>BatchPrediction</code> changed to DELETED.</p> <p> <b>Caution:</b> The result of the <code>DeleteBatchPrediction</code> operation is irreversible.</p>',
      operationId: 'DeleteBatchPrediction',
    },
  })
