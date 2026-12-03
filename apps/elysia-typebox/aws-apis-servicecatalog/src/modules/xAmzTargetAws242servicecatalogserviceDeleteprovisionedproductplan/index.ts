import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  DeleteProvisionedProductPlanInputSchema,
  DeleteProvisionedProductPlanOutputSchema,
  IdSchema,
  IgnoreErrorsSchema,
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceDeleteprovisionedproductplanModel } from './model'

export const xAmzTargetAws242servicecatalogserviceDeleteprovisionedproductplan = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    DeleteProvisionedProductPlanInput: DeleteProvisionedProductPlanInputSchema,
    DeleteProvisionedProductPlanOutput: DeleteProvisionedProductPlanOutputSchema,
    Id: IdSchema,
    IgnoreErrors: IgnoreErrorsSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisionedProductPlan',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceDeleteprovisionedproductplanModel.DeleteProvisionedProductPlanHeaders,
      body: 'DeleteProvisionedProductPlanInput',
      response: {
        200: 'DeleteProvisionedProductPlanOutput',
        480: 'InvalidParametersException',
        481: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description: 'Deletes the specified plan.',
        operationId: 'DeleteProvisionedProductPlan',
      },
    },
  )
