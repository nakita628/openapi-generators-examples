import { Elysia } from 'elysia'
import {
  EntityIdSchema,
  EntityNameSchema,
  InternalServerExceptionSchema,
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UpdateEvaluationInputSchema,
  UpdateEvaluationOutputSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonml20141212UpdateevaluationModel } from './model'

export const xAmzTargetAmazonml20141212Updateevaluation = new Elysia()
  .model({
    EntityId: EntityIdSchema,
    EntityName: EntityNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UpdateEvaluationInput: UpdateEvaluationInputSchema,
    UpdateEvaluationOutput: UpdateEvaluationOutputSchema,
  })
  .post('/#X-Amz-Target=AmazonML_20141212.UpdateEvaluation', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonml20141212UpdateevaluationModel.UpdateEvaluationHeaders,
    body: 'UpdateEvaluationInput',
    response: {
      200: 'UpdateEvaluationOutput',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates the <code>EvaluationName</code> of an <code>Evaluation</code>.</p> <p>You can use the <code>GetEvaluation</code> operation to view the contents of the updated data element.</p>',
      operationId: 'UpdateEvaluation',
    },
  })
