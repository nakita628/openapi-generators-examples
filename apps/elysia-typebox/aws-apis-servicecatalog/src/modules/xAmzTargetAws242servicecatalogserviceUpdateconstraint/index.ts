import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  AccountIdSchema,
  ConstraintDescriptionSchema,
  ConstraintDetailSchema,
  ConstraintParametersSchema,
  ConstraintTypeSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StatusSchema,
  UpdateConstraintInputSchema,
  UpdateConstraintOutputSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceUpdateconstraintModel } from './model'

export const xAmzTargetAws242servicecatalogserviceUpdateconstraint = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    AccountId: AccountIdSchema,
    ConstraintDescription: ConstraintDescriptionSchema,
    ConstraintDetail: ConstraintDetailSchema,
    ConstraintParameters: ConstraintParametersSchema,
    ConstraintType: ConstraintTypeSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Status: StatusSchema,
    UpdateConstraintInput: UpdateConstraintInputSchema,
    UpdateConstraintOutput: UpdateConstraintOutputSchema,
  })
  .post('/#X-Amz-Target=AWS242ServiceCatalogService.UpdateConstraint', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAws242servicecatalogserviceUpdateconstraintModel.UpdateConstraintHeaders,
    body: 'UpdateConstraintInput',
    response: {
      200: 'UpdateConstraintOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidParametersException',
    },
    detail: {
      tags: [],
      description: 'Updates the specified constraint.',
      operationId: 'UpdateConstraint',
    },
  })
