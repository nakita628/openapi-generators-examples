import { Elysia } from 'elysia'
import {
  AssociateBudgetWithResourceInputSchema,
  AssociateBudgetWithResourceOutputSchema,
  BudgetNameSchema,
  DuplicateResourceExceptionSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceAssociatebudgetwithresourceModel } from './model'

export const xAmzTargetAws242servicecatalogserviceAssociatebudgetwithresource = new Elysia()
  .model({
    AssociateBudgetWithResourceInput: AssociateBudgetWithResourceInputSchema,
    AssociateBudgetWithResourceOutput: AssociateBudgetWithResourceOutputSchema,
    BudgetName: BudgetNameSchema,
    DuplicateResourceException: DuplicateResourceExceptionSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.AssociateBudgetWithResource',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceAssociatebudgetwithresourceModel.AssociateBudgetWithResourceHeaders,
      body: 'AssociateBudgetWithResourceInput',
      response: {
        200: 'AssociateBudgetWithResourceOutput',
        480: 'InvalidParametersException',
        481: 'DuplicateResourceException',
        482: 'LimitExceededException',
        483: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description: 'Associates the specified budget with the specified resource.',
        operationId: 'AssociateBudgetWithResource',
      },
    },
  )
