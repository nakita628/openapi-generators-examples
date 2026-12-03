import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  HasDefaultPathSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  ListProvisioningArtifactsForServiceActionInputSchema,
  ListProvisioningArtifactsForServiceActionOutputSchema,
  PageSizeSchema,
  PageTokenSchema,
  ProductTypeSchema,
  ProductViewDistributorSchema,
  ProductViewNameSchema,
  ProductViewOwnerSchema,
  ProductViewShortDescriptionSchema,
  ProductViewSummarySchema,
  ProvisioningArtifactSchema,
  ProvisioningArtifactCreatedTimeSchema,
  ProvisioningArtifactDescriptionSchema,
  ProvisioningArtifactGuidanceSchema,
  ProvisioningArtifactNameSchema,
  ProvisioningArtifactViewSchema,
  ProvisioningArtifactViewsSchema,
  ResourceNotFoundExceptionSchema,
  SupportDescriptionSchema,
  SupportEmailSchema,
  SupportUrlSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceListprovisioningartifactsforserviceactionModel } from './model'

export const xAmzTargetAws242servicecatalogserviceListprovisioningartifactsforserviceaction =
  new Elysia()
    .model({
      AcceptLanguage: AcceptLanguageSchema,
      HasDefaultPath: HasDefaultPathSchema,
      Id: IdSchema,
      InvalidParametersException: InvalidParametersExceptionSchema,
      ListProvisioningArtifactsForServiceActionInput:
        ListProvisioningArtifactsForServiceActionInputSchema,
      ListProvisioningArtifactsForServiceActionOutput:
        ListProvisioningArtifactsForServiceActionOutputSchema,
      PageSize: PageSizeSchema,
      PageToken: PageTokenSchema,
      ProductType: ProductTypeSchema,
      ProductViewDistributor: ProductViewDistributorSchema,
      ProductViewName: ProductViewNameSchema,
      ProductViewOwner: ProductViewOwnerSchema,
      ProductViewShortDescription: ProductViewShortDescriptionSchema,
      ProductViewSummary: ProductViewSummarySchema,
      ProvisioningArtifact: ProvisioningArtifactSchema,
      ProvisioningArtifactCreatedTime: ProvisioningArtifactCreatedTimeSchema,
      ProvisioningArtifactDescription: ProvisioningArtifactDescriptionSchema,
      ProvisioningArtifactGuidance: ProvisioningArtifactGuidanceSchema,
      ProvisioningArtifactName: ProvisioningArtifactNameSchema,
      ProvisioningArtifactView: ProvisioningArtifactViewSchema,
      ProvisioningArtifactViews: ProvisioningArtifactViewsSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
      SupportDescription: SupportDescriptionSchema,
      SupportEmail: SupportEmailSchema,
      SupportUrl: SupportUrlSchema,
    })
    .post(
      '/#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction',
      ({ query, headers, body }) => { throw new Error('Not implemented') },
      {
        query:
          XAmzTargetAws242servicecatalogserviceListprovisioningartifactsforserviceactionModel.ListProvisioningArtifactsForServiceActionQuery,
        headers:
          XAmzTargetAws242servicecatalogserviceListprovisioningartifactsforserviceactionModel.ListProvisioningArtifactsForServiceActionHeaders,
        body: 'ListProvisioningArtifactsForServiceActionInput',
        response: {
          200: 'ListProvisioningArtifactsForServiceActionOutput',
          480: 'ResourceNotFoundException',
          481: 'InvalidParametersException',
        },
        detail: {
          tags: [],
          description:
            'Lists all provisioning artifacts (also known as versions) for the specified self-service action.',
          operationId: 'ListProvisioningArtifactsForServiceAction',
        },
      },
    )
