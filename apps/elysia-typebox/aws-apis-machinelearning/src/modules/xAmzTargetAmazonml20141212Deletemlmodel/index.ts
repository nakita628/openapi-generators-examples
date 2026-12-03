import { Elysia } from 'elysia'
import {
  DeleteMLModelInputSchema,
  DeleteMLModelOutputSchema,
  EntityIdSchema,
  InternalServerExceptionSchema,
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonml20141212DeletemlmodelModel } from './model'

export const xAmzTargetAmazonml20141212Deletemlmodel = new Elysia()
  .model({
    DeleteMLModelInput: DeleteMLModelInputSchema,
    DeleteMLModelOutput: DeleteMLModelOutputSchema,
    EntityId: EntityIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonML_20141212.DeleteMLModel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonml20141212DeletemlmodelModel.DeleteMLModelHeaders,
    body: 'DeleteMLModelInput',
    response: {
      200: 'DeleteMLModelOutput',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Assigns the <code>DELETED</code> status to an <code>MLModel</code>, rendering it unusable.</p> <p>After using the <code>DeleteMLModel</code> operation, you can use the <code>GetMLModel</code> operation to verify that the status of the <code>MLModel</code> changed to DELETED.</p> <p> <b>Caution:</b> The result of the <code>DeleteMLModel</code> operation is irreversible.</p>',
      operationId: 'DeleteMLModel',
    },
  })
