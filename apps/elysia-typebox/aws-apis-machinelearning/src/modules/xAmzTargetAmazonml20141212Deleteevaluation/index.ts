import { Elysia } from 'elysia'
import {
  DeleteEvaluationInputSchema,
  DeleteEvaluationOutputSchema,
  EntityIdSchema,
  InternalServerExceptionSchema,
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonml20141212DeleteevaluationModel } from './model'

export const xAmzTargetAmazonml20141212Deleteevaluation = new Elysia()
  .model({
    DeleteEvaluationInput: DeleteEvaluationInputSchema,
    DeleteEvaluationOutput: DeleteEvaluationOutputSchema,
    EntityId: EntityIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonML_20141212.DeleteEvaluation', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonml20141212DeleteevaluationModel.DeleteEvaluationHeaders,
    body: 'DeleteEvaluationInput',
    response: {
      200: 'DeleteEvaluationOutput',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Assigns the <code>DELETED</code> status to an <code>Evaluation</code>, rendering it unusable.</p> <p>After invoking the <code>DeleteEvaluation</code> operation, you can use the <code>GetEvaluation</code> operation to verify that the status of the <code>Evaluation</code> changed to <code>DELETED</code>.</p> <p> <b>Caution:</b> The results of the <code>DeleteEvaluation</code> operation are irreversible.</p>',
      operationId: 'DeleteEvaluation',
    },
  })
