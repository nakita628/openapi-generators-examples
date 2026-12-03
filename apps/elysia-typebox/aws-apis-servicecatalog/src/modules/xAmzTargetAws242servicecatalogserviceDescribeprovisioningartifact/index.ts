import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  CreationTimeSchema,
  DescribeProvisioningArtifactInputSchema,
  DescribeProvisioningArtifactOutputSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  ProductViewNameSchema,
  ProvisioningArtifactActiveSchema,
  ProvisioningArtifactDetailSchema,
  ProvisioningArtifactGuidanceSchema,
  ProvisioningArtifactInfoSchema,
  ProvisioningArtifactInfoValueSchema,
  ProvisioningArtifactNameSchema,
  ProvisioningArtifactTypeSchema,
  ResourceNotFoundExceptionSchema,
  SourceRevisionSchema,
  StatusSchema,
  VerboseSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceDescribeprovisioningartifactModel } from './model'

export const xAmzTargetAws242servicecatalogserviceDescribeprovisioningartifact = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    CreationTime: CreationTimeSchema,
    DescribeProvisioningArtifactInput: DescribeProvisioningArtifactInputSchema,
    DescribeProvisioningArtifactOutput: DescribeProvisioningArtifactOutputSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    ProductViewName: ProductViewNameSchema,
    ProvisioningArtifactActive: ProvisioningArtifactActiveSchema,
    ProvisioningArtifactDetail: ProvisioningArtifactDetailSchema,
    ProvisioningArtifactGuidance: ProvisioningArtifactGuidanceSchema,
    ProvisioningArtifactInfo: ProvisioningArtifactInfoSchema,
    ProvisioningArtifactInfoValue: ProvisioningArtifactInfoValueSchema,
    ProvisioningArtifactName: ProvisioningArtifactNameSchema,
    ProvisioningArtifactType: ProvisioningArtifactTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SourceRevision: SourceRevisionSchema,
    Status: StatusSchema,
    Verbose: VerboseSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningArtifact',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceDescribeprovisioningartifactModel.DescribeProvisioningArtifactHeaders,
      body: 'DescribeProvisioningArtifactInput',
      response: {
        200: 'DescribeProvisioningArtifactOutput',
        480: 'ResourceNotFoundException',
        481: 'InvalidParametersException',
      },
      detail: {
        tags: [],
        description:
          'Gets information about the specified provisioning artifact (also known as a version) for the specified product.',
        operationId: 'DescribeProvisioningArtifact',
      },
    },
  )
