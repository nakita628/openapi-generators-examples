import { Elysia } from 'elysia'
import {
  AccountIdSchema,
  AggregateResourceIdentifierSchema,
  AwsRegionSchema,
  ConfigurationAggregatorNameSchema,
  DiscoveredResourceIdentifierListSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  LimitSchema,
  ListAggregateDiscoveredResourcesRequestSchema,
  ListAggregateDiscoveredResourcesResponseSchema,
  NextTokenSchema,
  NoSuchConfigurationAggregatorExceptionSchema,
  ResourceFiltersSchema,
  ResourceIdSchema,
  ResourceNameSchema,
  ResourceTypeSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceListaggregatediscoveredresourcesModel } from './model'

export const xAmzTargetStarlingdoveserviceListaggregatediscoveredresources = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    AggregateResourceIdentifier: AggregateResourceIdentifierSchema,
    AwsRegion: AwsRegionSchema,
    ConfigurationAggregatorName: ConfigurationAggregatorNameSchema,
    DiscoveredResourceIdentifierList: DiscoveredResourceIdentifierListSchema,
    InvalidLimitException: InvalidLimitExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    Limit: LimitSchema,
    ListAggregateDiscoveredResourcesRequest: ListAggregateDiscoveredResourcesRequestSchema,
    ListAggregateDiscoveredResourcesResponse: ListAggregateDiscoveredResourcesResponseSchema,
    NextToken: NextTokenSchema,
    NoSuchConfigurationAggregatorException: NoSuchConfigurationAggregatorExceptionSchema,
    ResourceFilters: ResourceFiltersSchema,
    ResourceId: ResourceIdSchema,
    ResourceName: ResourceNameSchema,
    ResourceType: ResourceTypeSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.ListAggregateDiscoveredResources',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetStarlingdoveserviceListaggregatediscoveredresourcesModel.ListAggregateDiscoveredResourcesQuery,
      headers:
        XAmzTargetStarlingdoveserviceListaggregatediscoveredresourcesModel.ListAggregateDiscoveredResourcesHeaders,
      body: 'ListAggregateDiscoveredResourcesRequest',
      response: {
        200: 'ListAggregateDiscoveredResourcesResponse',
        480: 'ValidationException',
        481: 'InvalidLimitException',
        482: 'InvalidNextTokenException',
        483: 'NoSuchConfigurationAggregatorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Accepts a resource type and returns a list of resource identifiers that are aggregated for a specific resource type across accounts and regions. A resource identifier includes the resource type, ID, (if available) the custom resource name, source account, and source region. You can narrow the results to include only resources that have specific resource IDs, or a resource name, or source account ID, or source region.</p> <p>For example, if the input consists of accountID 12345678910 and the region is us-east-1 for resource type <code>AWS::EC2::Instance</code> then the API returns all the EC2 instance identifiers of accountID 12345678910 and region us-east-1.</p>',
        operationId: 'ListAggregateDiscoveredResources',
      },
    },
  )
