import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  BatchAssociateServiceActionWithProvisioningArtifactInputSchema,
  BatchAssociateServiceActionWithProvisioningArtifactOutputSchema,
  FailedServiceActionAssociationSchema,
  FailedServiceActionAssociationsSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  ServiceActionAssociationSchema,
  ServiceActionAssociationErrorCodeSchema,
  ServiceActionAssociationErrorMessageSchema,
  ServiceActionAssociationsSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceBatchassociateserviceactionwithprovisioningartifactModel } from './model'

export const xAmzTargetAws242servicecatalogserviceBatchassociateserviceactionwithprovisioningartifact =
  new Elysia()
    .model({
      AcceptLanguage: AcceptLanguageSchema,
      BatchAssociateServiceActionWithProvisioningArtifactInput:
        BatchAssociateServiceActionWithProvisioningArtifactInputSchema,
      BatchAssociateServiceActionWithProvisioningArtifactOutput:
        BatchAssociateServiceActionWithProvisioningArtifactOutputSchema,
      FailedServiceActionAssociation: FailedServiceActionAssociationSchema,
      FailedServiceActionAssociations: FailedServiceActionAssociationsSchema,
      Id: IdSchema,
      InvalidParametersException: InvalidParametersExceptionSchema,
      ServiceActionAssociation: ServiceActionAssociationSchema,
      ServiceActionAssociationErrorCode: ServiceActionAssociationErrorCodeSchema,
      ServiceActionAssociationErrorMessage: ServiceActionAssociationErrorMessageSchema,
      ServiceActionAssociations: ServiceActionAssociationsSchema,
    })
    .post(
      '/#X-Amz-Target=AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetAws242servicecatalogserviceBatchassociateserviceactionwithprovisioningartifactModel.BatchAssociateServiceActionWithProvisioningArtifactHeaders,
        body: 'BatchAssociateServiceActionWithProvisioningArtifactInput',
        response: {
          200: 'BatchAssociateServiceActionWithProvisioningArtifactOutput',
          480: 'InvalidParametersException',
        },
        detail: {
          tags: [],
          description: 'Associates multiple self-service actions with provisioning artifacts.',
          operationId: 'BatchAssociateServiceActionWithProvisioningArtifact',
        },
      },
    )
