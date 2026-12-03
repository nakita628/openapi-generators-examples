import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  ListServiceActionsForProvisioningArtifactInputSchema,
  ListServiceActionsForProvisioningArtifactOutputSchema,
  PageSizeSchema,
  PageTokenSchema,
  ResourceNotFoundExceptionSchema,
  ServiceActionDefinitionTypeSchema,
  ServiceActionDescriptionSchema,
  ServiceActionNameSchema,
  ServiceActionSummariesSchema,
  ServiceActionSummarySchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceListserviceactionsforprovisioningartifactModel } from './model'

export const xAmzTargetAws242servicecatalogserviceListserviceactionsforprovisioningartifact =
  new Elysia()
    .model({
      AcceptLanguage: AcceptLanguageSchema,
      Id: IdSchema,
      InvalidParametersException: InvalidParametersExceptionSchema,
      ListServiceActionsForProvisioningArtifactInput:
        ListServiceActionsForProvisioningArtifactInputSchema,
      ListServiceActionsForProvisioningArtifactOutput:
        ListServiceActionsForProvisioningArtifactOutputSchema,
      PageSize: PageSizeSchema,
      PageToken: PageTokenSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
      ServiceActionDefinitionType: ServiceActionDefinitionTypeSchema,
      ServiceActionDescription: ServiceActionDescriptionSchema,
      ServiceActionName: ServiceActionNameSchema,
      ServiceActionSummaries: ServiceActionSummariesSchema,
      ServiceActionSummary: ServiceActionSummarySchema,
    })
    .post(
      '/#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact',
      ({ query, headers, body }) => { throw new Error('Not implemented') },
      {
        query:
          XAmzTargetAws242servicecatalogserviceListserviceactionsforprovisioningartifactModel.ListServiceActionsForProvisioningArtifactQuery,
        headers:
          XAmzTargetAws242servicecatalogserviceListserviceactionsforprovisioningartifactModel.ListServiceActionsForProvisioningArtifactHeaders,
        body: 'ListServiceActionsForProvisioningArtifactInput',
        response: {
          200: 'ListServiceActionsForProvisioningArtifactOutput',
          480: 'ResourceNotFoundException',
          481: 'InvalidParametersException',
        },
        detail: {
          tags: [],
          description:
            'Returns a paginated list of self-service actions associated with the specified Product ID and Provisioning Artifact ID.',
          operationId: 'ListServiceActionsForProvisioningArtifact',
        },
      },
    )
