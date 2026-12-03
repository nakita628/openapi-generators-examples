import { Elysia } from 'elysia'
import {
  AboutTextSchema,
  ArchitectureSchema,
  ArchitectureListSchema,
  InvalidParameterExceptionSchema,
  LogoImageBlobSchema,
  MarketplaceCertifiedSchema,
  OperatingSystemSchema,
  OperatingSystemListSchema,
  PutRepositoryCatalogDataRequestSchema,
  PutRepositoryCatalogDataResponseSchema,
  RegistryIdSchema,
  RepositoryCatalogDataSchema,
  RepositoryCatalogDataInputSchema,
  RepositoryDescriptionSchema,
  RepositoryNameSchema,
  RepositoryNotFoundExceptionSchema,
  ResourceUrlSchema,
  ServerExceptionSchema,
  UnsupportedCommandExceptionSchema,
  UsageTextSchema,
} from '../../components/schemas'
import { XAmzTargetSpencerfrontendservicePutrepositorycatalogdataModel } from './model'

export const xAmzTargetSpencerfrontendservicePutrepositorycatalogdata = new Elysia()
  .model({
    AboutText: AboutTextSchema,
    Architecture: ArchitectureSchema,
    ArchitectureList: ArchitectureListSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LogoImageBlob: LogoImageBlobSchema,
    MarketplaceCertified: MarketplaceCertifiedSchema,
    OperatingSystem: OperatingSystemSchema,
    OperatingSystemList: OperatingSystemListSchema,
    PutRepositoryCatalogDataRequest: PutRepositoryCatalogDataRequestSchema,
    PutRepositoryCatalogDataResponse: PutRepositoryCatalogDataResponseSchema,
    RegistryId: RegistryIdSchema,
    RepositoryCatalogData: RepositoryCatalogDataSchema,
    RepositoryCatalogDataInput: RepositoryCatalogDataInputSchema,
    RepositoryDescription: RepositoryDescriptionSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    ResourceUrl: ResourceUrlSchema,
    ServerException: ServerExceptionSchema,
    UnsupportedCommandException: UnsupportedCommandExceptionSchema,
    UsageText: UsageTextSchema,
  })
  .post(
    '/#X-Amz-Target=SpencerFrontendService.PutRepositoryCatalogData',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetSpencerfrontendservicePutrepositorycatalogdataModel.PutRepositoryCatalogDataHeaders,
      body: 'PutRepositoryCatalogDataRequest',
      response: {
        200: 'PutRepositoryCatalogDataResponse',
        480: 'ServerException',
        481: 'InvalidParameterException',
        482: 'RepositoryNotFoundException',
        483: 'UnsupportedCommandException',
      },
      detail: {
        tags: [],
        description: 'Creates or updates the catalog data for a repository in a public registry.',
        operationId: 'PutRepositoryCatalogData',
      },
    },
  )
