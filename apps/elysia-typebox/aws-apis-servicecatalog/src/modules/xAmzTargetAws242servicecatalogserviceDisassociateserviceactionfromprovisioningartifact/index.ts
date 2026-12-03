import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  DisassociateServiceActionFromProvisioningArtifactInputSchema,
  DisassociateServiceActionFromProvisioningArtifactOutputSchema,
  IdSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceDisassociateserviceactionfromprovisioningartifactModel } from './model'

export const xAmzTargetAws242servicecatalogserviceDisassociateserviceactionfromprovisioningartifact =
  new Elysia()
    .model({
      AcceptLanguage: AcceptLanguageSchema,
      DisassociateServiceActionFromProvisioningArtifactInput:
        DisassociateServiceActionFromProvisioningArtifactInputSchema,
      DisassociateServiceActionFromProvisioningArtifactOutput:
        DisassociateServiceActionFromProvisioningArtifactOutputSchema,
      Id: IdSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetAws242servicecatalogserviceDisassociateserviceactionfromprovisioningartifactModel.DisassociateServiceActionFromProvisioningArtifactHeaders,
        body: 'DisassociateServiceActionFromProvisioningArtifactInput',
        response: {
          200: 'DisassociateServiceActionFromProvisioningArtifactOutput',
          480: 'ResourceNotFoundException',
        },
        detail: {
          tags: [],
          description:
            'Disassociates the specified self-service action association from the specified provisioning artifact.',
          operationId: 'DisassociateServiceActionFromProvisioningArtifact',
        },
      },
    )
