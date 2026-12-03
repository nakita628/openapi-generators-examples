import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  DescribeProductViewInputSchema,
  DescribeProductViewOutputSchema,
  HasDefaultPathSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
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
  ProvisioningArtifactsSchema,
  ResourceNotFoundExceptionSchema,
  SupportDescriptionSchema,
  SupportEmailSchema,
  SupportUrlSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceDescribeproductviewModel } from './model'

export const xAmzTargetAws242servicecatalogserviceDescribeproductview = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    DescribeProductViewInput: DescribeProductViewInputSchema,
    DescribeProductViewOutput: DescribeProductViewOutputSchema,
    HasDefaultPath: HasDefaultPathSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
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
    ProvisioningArtifacts: ProvisioningArtifactsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SupportDescription: SupportDescriptionSchema,
    SupportEmail: SupportEmailSchema,
    SupportUrl: SupportUrlSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductView',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceDescribeproductviewModel.DescribeProductViewHeaders,
      body: 'DescribeProductViewInput',
      response: {
        200: 'DescribeProductViewOutput',
        480: 'ResourceNotFoundException',
        481: 'InvalidParametersException',
      },
      detail: {
        tags: [],
        description: 'Gets information about the specified product.',
        operationId: 'DescribeProductView',
      },
    },
  )
