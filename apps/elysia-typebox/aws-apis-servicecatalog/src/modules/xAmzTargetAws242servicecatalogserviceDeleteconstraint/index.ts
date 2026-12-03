import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  DeleteConstraintInputSchema,
  DeleteConstraintOutputSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceDeleteconstraintModel } from './model'

export const xAmzTargetAws242servicecatalogserviceDeleteconstraint = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    DeleteConstraintInput: DeleteConstraintInputSchema,
    DeleteConstraintOutput: DeleteConstraintOutputSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWS242ServiceCatalogService.DeleteConstraint', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAws242servicecatalogserviceDeleteconstraintModel.DeleteConstraintHeaders,
    body: 'DeleteConstraintInput',
    response: {
      200: 'DeleteConstraintOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidParametersException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified constraint.</p> <p>A delegated admin is authorized to invoke this command.</p>',
      operationId: 'DeleteConstraint',
    },
  })
