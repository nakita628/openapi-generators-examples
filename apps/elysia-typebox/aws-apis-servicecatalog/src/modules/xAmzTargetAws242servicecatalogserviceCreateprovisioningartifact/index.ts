import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  CreateProvisioningArtifactInputSchema,
  CreateProvisioningArtifactOutputSchema,
  CreationTimeSchema,
  DisableTemplateValidationSchema,
  IdSchema,
  IdempotencyTokenSchema,
  InvalidParametersExceptionSchema,
  LimitExceededExceptionSchema,
  ProvisioningArtifactActiveSchema,
  ProvisioningArtifactDescriptionSchema,
  ProvisioningArtifactDetailSchema,
  ProvisioningArtifactGuidanceSchema,
  ProvisioningArtifactInfoSchema,
  ProvisioningArtifactInfoValueSchema,
  ProvisioningArtifactNameSchema,
  ProvisioningArtifactPropertiesSchema,
  ProvisioningArtifactTypeSchema,
  ResourceNotFoundExceptionSchema,
  SourceRevisionSchema,
  StatusSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceCreateprovisioningartifactModel } from './model'

export const xAmzTargetAws242servicecatalogserviceCreateprovisioningartifact = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    CreateProvisioningArtifactInput: CreateProvisioningArtifactInputSchema,
    CreateProvisioningArtifactOutput: CreateProvisioningArtifactOutputSchema,
    CreationTime: CreationTimeSchema,
    DisableTemplateValidation: DisableTemplateValidationSchema,
    Id: IdSchema,
    IdempotencyToken: IdempotencyTokenSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ProvisioningArtifactActive: ProvisioningArtifactActiveSchema,
    ProvisioningArtifactDescription: ProvisioningArtifactDescriptionSchema,
    ProvisioningArtifactDetail: ProvisioningArtifactDetailSchema,
    ProvisioningArtifactGuidance: ProvisioningArtifactGuidanceSchema,
    ProvisioningArtifactInfo: ProvisioningArtifactInfoSchema,
    ProvisioningArtifactInfoValue: ProvisioningArtifactInfoValueSchema,
    ProvisioningArtifactName: ProvisioningArtifactNameSchema,
    ProvisioningArtifactProperties: ProvisioningArtifactPropertiesSchema,
    ProvisioningArtifactType: ProvisioningArtifactTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SourceRevision: SourceRevisionSchema,
    Status: StatusSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisioningArtifact',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceCreateprovisioningartifactModel.CreateProvisioningArtifactHeaders,
      body: 'CreateProvisioningArtifactInput',
      response: {
        200: 'CreateProvisioningArtifactOutput',
        480: 'ResourceNotFoundException',
        481: 'InvalidParametersException',
        482: 'LimitExceededException',
      },
      detail: {
        tags: [],
        description:
          '<p>Creates a provisioning artifact (also known as a version) for the specified product.</p> <p>You cannot create a provisioning artifact for a product that was shared with you.</p> <p>The user or role that performs this operation must have the <code>cloudformation:GetTemplate</code> IAM policy permission. This policy permission is required when using the <code>ImportFromPhysicalId</code> template source in the information data section.</p>',
        operationId: 'CreateProvisioningArtifact',
      },
    },
  )
