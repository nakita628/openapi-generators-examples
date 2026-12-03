import { Elysia } from 'elysia'
import {
  EntityIdSchema,
  EntityNameSchema,
  InternalServerExceptionSchema,
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ScoreThresholdSchema,
  UpdateMLModelInputSchema,
  UpdateMLModelOutputSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonml20141212UpdatemlmodelModel } from './model'

export const xAmzTargetAmazonml20141212Updatemlmodel = new Elysia()
  .model({
    EntityId: EntityIdSchema,
    EntityName: EntityNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ScoreThreshold: ScoreThresholdSchema,
    UpdateMLModelInput: UpdateMLModelInputSchema,
    UpdateMLModelOutput: UpdateMLModelOutputSchema,
  })
  .post('/#X-Amz-Target=AmazonML_20141212.UpdateMLModel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonml20141212UpdatemlmodelModel.UpdateMLModelHeaders,
    body: 'UpdateMLModelInput',
    response: {
      200: 'UpdateMLModelOutput',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates the <code>MLModelName</code> and the <code>ScoreThreshold</code> of an <code>MLModel</code>.</p> <p>You can use the <code>GetMLModel</code> operation to view the contents of the updated data element.</p>',
      operationId: 'UpdateMLModel',
    },
  })
