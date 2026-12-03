import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  AccountIdSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  ListStackInstancesForProvisionedProductInputSchema,
  ListStackInstancesForProvisionedProductOutputSchema,
  PageSizeSchema,
  PageTokenSchema,
  RegionSchema,
  ResourceNotFoundExceptionSchema,
  StackInstanceSchema,
  StackInstanceStatusSchema,
  StackInstancesSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceListstackinstancesforprovisionedproductModel } from './model'

export const xAmzTargetAws242servicecatalogserviceListstackinstancesforprovisionedproduct =
  new Elysia()
    .model({
      AcceptLanguage: AcceptLanguageSchema,
      AccountId: AccountIdSchema,
      Id: IdSchema,
      InvalidParametersException: InvalidParametersExceptionSchema,
      ListStackInstancesForProvisionedProductInput:
        ListStackInstancesForProvisionedProductInputSchema,
      ListStackInstancesForProvisionedProductOutput:
        ListStackInstancesForProvisionedProductOutputSchema,
      PageSize: PageSizeSchema,
      PageToken: PageTokenSchema,
      Region: RegionSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
      StackInstance: StackInstanceSchema,
      StackInstanceStatus: StackInstanceStatusSchema,
      StackInstances: StackInstancesSchema,
    })
    .post(
      '/#X-Amz-Target=AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetAws242servicecatalogserviceListstackinstancesforprovisionedproductModel.ListStackInstancesForProvisionedProductHeaders,
        body: 'ListStackInstancesForProvisionedProductInput',
        response: {
          200: 'ListStackInstancesForProvisionedProductOutput',
          480: 'InvalidParametersException',
          481: 'ResourceNotFoundException',
        },
        detail: {
          tags: [],
          description:
            'Returns summary information about stack instances that are associated with the specified <code>CFN_STACKSET</code> type provisioned product. You can filter for stack instances that are associated with a specific Amazon Web Services account name or Region. ',
          operationId: 'ListStackInstancesForProvisionedProduct',
        },
      },
    )
