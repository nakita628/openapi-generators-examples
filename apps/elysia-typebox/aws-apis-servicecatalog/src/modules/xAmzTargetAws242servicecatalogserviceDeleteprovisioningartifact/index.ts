import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  DeleteProvisioningArtifactInputSchema,
  DeleteProvisioningArtifactOutputSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceDeleteprovisioningartifactModel } from './model'

export const xAmzTargetAws242servicecatalogserviceDeleteprovisioningartifact = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    DeleteProvisioningArtifactInput: DeleteProvisioningArtifactInputSchema,
    DeleteProvisioningArtifactOutput: DeleteProvisioningArtifactOutputSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisioningArtifact',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceDeleteprovisioningartifactModel.DeleteProvisioningArtifactHeaders,
      body: 'DeleteProvisioningArtifactInput',
      response: {
        200: 'DeleteProvisioningArtifactOutput',
        480: 'ResourceNotFoundException',
        481: 'ResourceInUseException',
        482: 'InvalidParametersException',
      },
      detail: {
        tags: [],
        description:
          '<p>Deletes the specified provisioning artifact (also known as a version) for the specified product.</p> <p>You cannot delete a provisioning artifact associated with a product that was shared with you. You cannot delete the last provisioning artifact for a product, because a product must have at least one provisioning artifact.</p>',
        operationId: 'DeleteProvisioningArtifact',
      },
    },
  )
