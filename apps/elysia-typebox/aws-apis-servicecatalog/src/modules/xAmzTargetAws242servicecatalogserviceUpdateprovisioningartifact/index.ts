import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  CreationTimeSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  ProvisioningArtifactActiveSchema,
  ProvisioningArtifactDescriptionSchema,
  ProvisioningArtifactDetailSchema,
  ProvisioningArtifactGuidanceSchema,
  ProvisioningArtifactInfoSchema,
  ProvisioningArtifactInfoValueSchema,
  ProvisioningArtifactNameSchema,
  ProvisioningArtifactTypeSchema,
  ResourceNotFoundExceptionSchema,
  SourceRevisionSchema,
  StatusSchema,
  UpdateProvisioningArtifactInputSchema,
  UpdateProvisioningArtifactOutputSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceUpdateprovisioningartifactModel } from './model'

export const xAmzTargetAws242servicecatalogserviceUpdateprovisioningartifact = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    CreationTime: CreationTimeSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    ProvisioningArtifactActive: ProvisioningArtifactActiveSchema,
    ProvisioningArtifactDescription: ProvisioningArtifactDescriptionSchema,
    ProvisioningArtifactDetail: ProvisioningArtifactDetailSchema,
    ProvisioningArtifactGuidance: ProvisioningArtifactGuidanceSchema,
    ProvisioningArtifactInfo: ProvisioningArtifactInfoSchema,
    ProvisioningArtifactInfoValue: ProvisioningArtifactInfoValueSchema,
    ProvisioningArtifactName: ProvisioningArtifactNameSchema,
    ProvisioningArtifactType: ProvisioningArtifactTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SourceRevision: SourceRevisionSchema,
    Status: StatusSchema,
    UpdateProvisioningArtifactInput: UpdateProvisioningArtifactInputSchema,
    UpdateProvisioningArtifactOutput: UpdateProvisioningArtifactOutputSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisioningArtifact',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceUpdateprovisioningartifactModel.UpdateProvisioningArtifactHeaders,
      body: 'UpdateProvisioningArtifactInput',
      response: {
        200: 'UpdateProvisioningArtifactOutput',
        480: 'ResourceNotFoundException',
        481: 'InvalidParametersException',
      },
      detail: {
        tags: [],
        description:
          '<p>Updates the specified provisioning artifact (also known as a version) for the specified product.</p> <p>You cannot update a provisioning artifact for a product that was shared with you.</p>',
        operationId: 'UpdateProvisioningArtifact',
      },
    },
  )
