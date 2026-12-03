import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  AccessLevelFilterSchema,
  AccessLevelFilterKeySchema,
  AccessLevelFilterValueSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  ListProvisionedProductPlansInputSchema,
  ListProvisionedProductPlansOutputSchema,
  PageSizeSchema,
  PageTokenSchema,
  ProvisionedProductNameSchema,
  ProvisionedProductPlanNameSchema,
  ProvisionedProductPlanSummarySchema,
  ProvisionedProductPlanTypeSchema,
  ProvisionedProductPlansSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceListprovisionedproductplansModel } from './model'

export const xAmzTargetAws242servicecatalogserviceListprovisionedproductplans = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    AccessLevelFilter: AccessLevelFilterSchema,
    AccessLevelFilterKey: AccessLevelFilterKeySchema,
    AccessLevelFilterValue: AccessLevelFilterValueSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    ListProvisionedProductPlansInput: ListProvisionedProductPlansInputSchema,
    ListProvisionedProductPlansOutput: ListProvisionedProductPlansOutputSchema,
    PageSize: PageSizeSchema,
    PageToken: PageTokenSchema,
    ProvisionedProductName: ProvisionedProductNameSchema,
    ProvisionedProductPlanName: ProvisionedProductPlanNameSchema,
    ProvisionedProductPlanSummary: ProvisionedProductPlanSummarySchema,
    ProvisionedProductPlanType: ProvisionedProductPlanTypeSchema,
    ProvisionedProductPlans: ProvisionedProductPlansSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListProvisionedProductPlans',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceListprovisionedproductplansModel.ListProvisionedProductPlansHeaders,
      body: 'ListProvisionedProductPlansInput',
      response: {
        200: 'ListProvisionedProductPlansOutput',
        480: 'ResourceNotFoundException',
        481: 'InvalidParametersException',
      },
      detail: {
        tags: [],
        description:
          'Lists the plans for the specified provisioned product or all plans to which the user has access.',
        operationId: 'ListProvisionedProductPlans',
      },
    },
  )
