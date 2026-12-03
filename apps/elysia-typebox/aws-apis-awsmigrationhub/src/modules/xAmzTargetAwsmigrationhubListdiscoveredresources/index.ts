import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConfigurationIdSchema,
  DiscoveredResourceSchema,
  DiscoveredResourceDescriptionSchema,
  DiscoveredResourceListSchema,
  HomeRegionNotSetExceptionSchema,
  InternalServerErrorSchema,
  InvalidInputExceptionSchema,
  ListDiscoveredResourcesRequestSchema,
  ListDiscoveredResourcesResultSchema,
  MaxResultsResourcesSchema,
  MigrationTaskNameSchema,
  ProgressUpdateStreamSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  TokenSchema,
} from '../../components/schemas'
import { XAmzTargetAwsmigrationhubListdiscoveredresourcesModel } from './model'

export const xAmzTargetAwsmigrationhubListdiscoveredresources = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConfigurationId: ConfigurationIdSchema,
    DiscoveredResource: DiscoveredResourceSchema,
    DiscoveredResourceDescription: DiscoveredResourceDescriptionSchema,
    DiscoveredResourceList: DiscoveredResourceListSchema,
    HomeRegionNotSetException: HomeRegionNotSetExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListDiscoveredResourcesRequest: ListDiscoveredResourcesRequestSchema,
    ListDiscoveredResourcesResult: ListDiscoveredResourcesResultSchema,
    MaxResultsResources: MaxResultsResourcesSchema,
    MigrationTaskName: MigrationTaskNameSchema,
    ProgressUpdateStream: ProgressUpdateStreamSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Token: TokenSchema,
  })
  .post(
    '/#X-Amz-Target=AWSMigrationHub.ListDiscoveredResources',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAwsmigrationhubListdiscoveredresourcesModel.ListDiscoveredResourcesQuery,
      headers: XAmzTargetAwsmigrationhubListdiscoveredresourcesModel.ListDiscoveredResourcesHeaders,
      body: 'ListDiscoveredResourcesRequest',
      response: {
        200: 'ListDiscoveredResourcesResult',
        480: 'AccessDeniedException',
        481: 'ThrottlingException',
        482: 'InternalServerError',
        483: 'ServiceUnavailableException',
        484: 'InvalidInputException',
        485: 'ResourceNotFoundException',
        486: 'HomeRegionNotSetException',
      },
      detail: {
        tags: [],
        description:
          'Lists discovered resources associated with the given <code>MigrationTask</code>.',
        operationId: 'ListDiscoveredResources',
      },
    },
  )
