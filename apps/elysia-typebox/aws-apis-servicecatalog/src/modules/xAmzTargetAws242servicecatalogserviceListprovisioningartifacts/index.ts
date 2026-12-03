import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  CreationTimeSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  ListProvisioningArtifactsInputSchema,
  ListProvisioningArtifactsOutputSchema,
  PageTokenSchema,
  ProvisioningArtifactActiveSchema,
  ProvisioningArtifactDetailSchema,
  ProvisioningArtifactDetailsSchema,
  ProvisioningArtifactGuidanceSchema,
  ProvisioningArtifactNameSchema,
  ProvisioningArtifactTypeSchema,
  ResourceNotFoundExceptionSchema,
  SourceRevisionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceListprovisioningartifactsModel } from './model'

export const xAmzTargetAws242servicecatalogserviceListprovisioningartifacts = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    CreationTime: CreationTimeSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    ListProvisioningArtifactsInput: ListProvisioningArtifactsInputSchema,
    ListProvisioningArtifactsOutput: ListProvisioningArtifactsOutputSchema,
    PageToken: PageTokenSchema,
    ProvisioningArtifactActive: ProvisioningArtifactActiveSchema,
    ProvisioningArtifactDetail: ProvisioningArtifactDetailSchema,
    ProvisioningArtifactDetails: ProvisioningArtifactDetailsSchema,
    ProvisioningArtifactGuidance: ProvisioningArtifactGuidanceSchema,
    ProvisioningArtifactName: ProvisioningArtifactNameSchema,
    ProvisioningArtifactType: ProvisioningArtifactTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SourceRevision: SourceRevisionSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifacts',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceListprovisioningartifactsModel.ListProvisioningArtifactsHeaders,
      body: 'ListProvisioningArtifactsInput',
      response: {
        200: 'ListProvisioningArtifactsOutput',
        480: 'ResourceNotFoundException',
        481: 'InvalidParametersException',
      },
      detail: {
        tags: [],
        description:
          'Lists all provisioning artifacts (also known as versions) for the specified product.',
        operationId: 'ListProvisioningArtifacts',
      },
    },
  )
