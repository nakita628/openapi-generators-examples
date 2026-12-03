import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  CopyOptionSchema,
  CopyOptionsSchema,
  CopyProductInputSchema,
  CopyProductOutputSchema,
  IdSchema,
  IdempotencyTokenSchema,
  InvalidParametersExceptionSchema,
  ProductArnSchema,
  ProductViewNameSchema,
  ProvisioningArtifactPropertyValueSchema,
  ResourceNotFoundExceptionSchema,
  SourceProvisioningArtifactPropertiesSchema,
  SourceProvisioningArtifactPropertiesMapSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceCopyproductModel } from './model'

export const xAmzTargetAws242servicecatalogserviceCopyproduct = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    CopyOption: CopyOptionSchema,
    CopyOptions: CopyOptionsSchema,
    CopyProductInput: CopyProductInputSchema,
    CopyProductOutput: CopyProductOutputSchema,
    Id: IdSchema,
    IdempotencyToken: IdempotencyTokenSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    ProductArn: ProductArnSchema,
    ProductViewName: ProductViewNameSchema,
    ProvisioningArtifactPropertyValue: ProvisioningArtifactPropertyValueSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SourceProvisioningArtifactProperties: SourceProvisioningArtifactPropertiesSchema,
    SourceProvisioningArtifactPropertiesMap: SourceProvisioningArtifactPropertiesMapSchema,
  })
  .post('/#X-Amz-Target=AWS242ServiceCatalogService.CopyProduct', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAws242servicecatalogserviceCopyproductModel.CopyProductHeaders,
    body: 'CopyProductInput',
    response: {
      200: 'CopyProductOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidParametersException',
    },
    detail: {
      tags: [],
      description:
        '<p>Copies the specified source product to the specified target product or a new product.</p> <p>You can copy a product to the same account or another account. You can copy a product to the same Region or another Region. If you copy a product to another account, you must first share the product in a portfolio using <a>CreatePortfolioShare</a>.</p> <p>This operation is performed asynchronously. To track the progress of the operation, use <a>DescribeCopyProductStatus</a>.</p>',
      operationId: 'CopyProduct',
    },
  })
