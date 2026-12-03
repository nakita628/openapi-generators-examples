import { Elysia } from 'elysia'
import {
  AboutTextSchema,
  ArchitectureSchema,
  ArchitectureListSchema,
  GetRepositoryCatalogDataRequestSchema,
  GetRepositoryCatalogDataResponseSchema,
  InvalidParameterExceptionSchema,
  MarketplaceCertifiedSchema,
  OperatingSystemSchema,
  OperatingSystemListSchema,
  RegistryIdSchema,
  RepositoryCatalogDataSchema,
  RepositoryCatalogDataNotFoundExceptionSchema,
  RepositoryDescriptionSchema,
  RepositoryNameSchema,
  RepositoryNotFoundExceptionSchema,
  ResourceUrlSchema,
  ServerExceptionSchema,
  UnsupportedCommandExceptionSchema,
  UsageTextSchema,
} from '../../components/schemas'
import { XAmzTargetSpencerfrontendserviceGetrepositorycatalogdataModel } from './model'

export const xAmzTargetSpencerfrontendserviceGetrepositorycatalogdata = new Elysia()
  .model({
    AboutText: AboutTextSchema,
    Architecture: ArchitectureSchema,
    ArchitectureList: ArchitectureListSchema,
    GetRepositoryCatalogDataRequest: GetRepositoryCatalogDataRequestSchema,
    GetRepositoryCatalogDataResponse: GetRepositoryCatalogDataResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MarketplaceCertified: MarketplaceCertifiedSchema,
    OperatingSystem: OperatingSystemSchema,
    OperatingSystemList: OperatingSystemListSchema,
    RegistryId: RegistryIdSchema,
    RepositoryCatalogData: RepositoryCatalogDataSchema,
    RepositoryCatalogDataNotFoundException: RepositoryCatalogDataNotFoundExceptionSchema,
    RepositoryDescription: RepositoryDescriptionSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    ResourceUrl: ResourceUrlSchema,
    ServerException: ServerExceptionSchema,
    UnsupportedCommandException: UnsupportedCommandExceptionSchema,
    UsageText: UsageTextSchema,
  })
  .post(
    '/#X-Amz-Target=SpencerFrontendService.GetRepositoryCatalogData',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetSpencerfrontendserviceGetrepositorycatalogdataModel.GetRepositoryCatalogDataHeaders,
      body: 'GetRepositoryCatalogDataRequest',
      response: {
        200: 'GetRepositoryCatalogDataResponse',
        480: 'ServerException',
        481: 'InvalidParameterException',
        482: 'RepositoryCatalogDataNotFoundException',
        483: 'RepositoryNotFoundException',
        484: 'UnsupportedCommandException',
      },
      detail: {
        tags: [],
        description:
          'Retrieve catalog metadata for a repository in a public registry. This metadata is displayed publicly in the Amazon ECR Public Gallery.',
        operationId: 'GetRepositoryCatalogData',
      },
    },
  )
