import { Elysia } from 'elysia'
import {
  AccountIdSchema,
  AwsRegionSchema,
  ConfigurationAggregatorNameSchema,
  GetAggregateDiscoveredResourceCountsRequestSchema,
  GetAggregateDiscoveredResourceCountsResponseSchema,
  GroupByAPILimitSchema,
  GroupedResourceCountSchema,
  GroupedResourceCountListSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  LongSchema,
  NextTokenSchema,
  NoSuchConfigurationAggregatorExceptionSchema,
  ResourceCountFiltersSchema,
  ResourceCountGroupKeySchema,
  ResourceTypeSchema,
  StringWithCharLimit256Schema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceGetaggregatediscoveredresourcecountsModel } from './model'

export const xAmzTargetStarlingdoveserviceGetaggregatediscoveredresourcecounts = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    AwsRegion: AwsRegionSchema,
    ConfigurationAggregatorName: ConfigurationAggregatorNameSchema,
    GetAggregateDiscoveredResourceCountsRequest: GetAggregateDiscoveredResourceCountsRequestSchema,
    GetAggregateDiscoveredResourceCountsResponse:
      GetAggregateDiscoveredResourceCountsResponseSchema,
    GroupByAPILimit: GroupByAPILimitSchema,
    GroupedResourceCount: GroupedResourceCountSchema,
    GroupedResourceCountList: GroupedResourceCountListSchema,
    InvalidLimitException: InvalidLimitExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    Long: LongSchema,
    NextToken: NextTokenSchema,
    NoSuchConfigurationAggregatorException: NoSuchConfigurationAggregatorExceptionSchema,
    ResourceCountFilters: ResourceCountFiltersSchema,
    ResourceCountGroupKey: ResourceCountGroupKeySchema,
    ResourceType: ResourceTypeSchema,
    StringWithCharLimit256: StringWithCharLimit256Schema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.GetAggregateDiscoveredResourceCounts',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetStarlingdoveserviceGetaggregatediscoveredresourcecountsModel.GetAggregateDiscoveredResourceCountsQuery,
      headers:
        XAmzTargetStarlingdoveserviceGetaggregatediscoveredresourcecountsModel.GetAggregateDiscoveredResourceCountsHeaders,
      body: 'GetAggregateDiscoveredResourceCountsRequest',
      response: {
        200: 'GetAggregateDiscoveredResourceCountsResponse',
        480: 'ValidationException',
        481: 'InvalidLimitException',
        482: 'InvalidNextTokenException',
        483: 'NoSuchConfigurationAggregatorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns the resource counts across accounts and regions that are present in your Config aggregator. You can request the resource counts by providing filters and GroupByKey.</p> <p>For example, if the input contains accountID 12345678910 and region us-east-1 in filters, the API returns the count of resources in account ID 12345678910 and region us-east-1. If the input contains ACCOUNT_ID as a GroupByKey, the API returns resource counts for all source accounts that are present in your aggregator.</p>',
        operationId: 'GetAggregateDiscoveredResourceCounts',
      },
    },
  )
