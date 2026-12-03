import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  AssociateServiceActionWithProvisioningArtifactInputSchema,
  AssociateServiceActionWithProvisioningArtifactOutputSchema,
  DuplicateResourceExceptionSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceAssociateserviceactionwithprovisioningartifactModel } from './model'

export const xAmzTargetAws242servicecatalogserviceAssociateserviceactionwithprovisioningartifact =
  new Elysia()
    .model({
      AcceptLanguage: AcceptLanguageSchema,
      AssociateServiceActionWithProvisioningArtifactInput:
        AssociateServiceActionWithProvisioningArtifactInputSchema,
      AssociateServiceActionWithProvisioningArtifactOutput:
        AssociateServiceActionWithProvisioningArtifactOutputSchema,
      DuplicateResourceException: DuplicateResourceExceptionSchema,
      Id: IdSchema,
      InvalidParametersException: InvalidParametersExceptionSchema,
      LimitExceededException: LimitExceededExceptionSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetAws242servicecatalogserviceAssociateserviceactionwithprovisioningartifactModel.AssociateServiceActionWithProvisioningArtifactHeaders,
        body: 'AssociateServiceActionWithProvisioningArtifactInput',
        response: {
          200: 'AssociateServiceActionWithProvisioningArtifactOutput',
          480: 'ResourceNotFoundException',
          481: 'DuplicateResourceException',
          482: 'LimitExceededException',
          483: 'InvalidParametersException',
        },
        detail: {
          tags: [],
          description: 'Associates a self-service action with a provisioning artifact.',
          operationId: 'AssociateServiceActionWithProvisioningArtifact',
        },
      },
    )
