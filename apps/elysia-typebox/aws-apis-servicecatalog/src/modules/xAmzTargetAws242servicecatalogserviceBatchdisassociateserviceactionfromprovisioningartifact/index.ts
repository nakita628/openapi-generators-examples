import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  BatchDisassociateServiceActionFromProvisioningArtifactInputSchema,
  BatchDisassociateServiceActionFromProvisioningArtifactOutputSchema,
  FailedServiceActionAssociationSchema,
  FailedServiceActionAssociationsSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  ServiceActionAssociationSchema,
  ServiceActionAssociationErrorCodeSchema,
  ServiceActionAssociationErrorMessageSchema,
  ServiceActionAssociationsSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceBatchdisassociateserviceactionfromprovisioningartifactModel } from './model'

export const xAmzTargetAws242servicecatalogserviceBatchdisassociateserviceactionfromprovisioningartifact =
  new Elysia()
    .model({
      AcceptLanguage: AcceptLanguageSchema,
      BatchDisassociateServiceActionFromProvisioningArtifactInput:
        BatchDisassociateServiceActionFromProvisioningArtifactInputSchema,
      BatchDisassociateServiceActionFromProvisioningArtifactOutput:
        BatchDisassociateServiceActionFromProvisioningArtifactOutputSchema,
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
      '/#X-Amz-Target=AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetAws242servicecatalogserviceBatchdisassociateserviceactionfromprovisioningartifactModel.BatchDisassociateServiceActionFromProvisioningArtifactHeaders,
        body: 'BatchDisassociateServiceActionFromProvisioningArtifactInput',
        response: {
          200: 'BatchDisassociateServiceActionFromProvisioningArtifactOutput',
          480: 'InvalidParametersException',
        },
        detail: {
          tags: [],
          description:
            'Disassociates a batch of self-service actions from the specified provisioning artifact.',
          operationId: 'BatchDisassociateServiceActionFromProvisioningArtifact',
        },
      },
    )
