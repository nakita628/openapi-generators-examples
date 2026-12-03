import { Elysia } from 'elysia'
import {
  BooleanSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  LimitSchema,
  ListDiscoveredResourcesRequestSchema,
  ListDiscoveredResourcesResponseSchema,
  NextTokenSchema,
  NoAvailableConfigurationRecorderExceptionSchema,
  ResourceDeletionTimeSchema,
  ResourceIdSchema,
  ResourceIdListSchema,
  ResourceIdentifierSchema,
  ResourceIdentifierListSchema,
  ResourceNameSchema,
  ResourceTypeSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceListdiscoveredresourcesModel } from './model'

export const xAmzTargetStarlingdoveserviceListdiscoveredresources = new Elysia()
  .model({
    Boolean: BooleanSchema,
    InvalidLimitException: InvalidLimitExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    Limit: LimitSchema,
    ListDiscoveredResourcesRequest: ListDiscoveredResourcesRequestSchema,
    ListDiscoveredResourcesResponse: ListDiscoveredResourcesResponseSchema,
    NextToken: NextTokenSchema,
    NoAvailableConfigurationRecorderException: NoAvailableConfigurationRecorderExceptionSchema,
    ResourceDeletionTime: ResourceDeletionTimeSchema,
    ResourceId: ResourceIdSchema,
    ResourceIdList: ResourceIdListSchema,
    ResourceIdentifier: ResourceIdentifierSchema,
    ResourceIdentifierList: ResourceIdentifierListSchema,
    ResourceName: ResourceNameSchema,
    ResourceType: ResourceTypeSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.ListDiscoveredResources',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetStarlingdoveserviceListdiscoveredresourcesModel.ListDiscoveredResourcesQuery,
      headers:
        XAmzTargetStarlingdoveserviceListdiscoveredresourcesModel.ListDiscoveredResourcesHeaders,
      body: 'ListDiscoveredResourcesRequest',
      response: {
        200: 'ListDiscoveredResourcesResponse',
        480: 'ValidationException',
        481: 'InvalidLimitException',
        482: 'InvalidNextTokenException',
        483: 'NoAvailableConfigurationRecorderException',
      },
      detail: {
        tags: [],
        description:
          '<p>Accepts a resource type and returns a list of resource identifiers for the resources of that type. A resource identifier includes the resource type, ID, and (if available) the custom resource name. The results consist of resources that Config has discovered, including those that Config is not currently recording. You can narrow the results to include only resources that have specific resource IDs or a resource name.</p> <note> <p>You can specify either resource IDs or a resource name, but not both, in the same request.</p> </note> <p>The response is paginated. By default, Config lists 100 resource identifiers on each page. You can customize this number with the <code>limit</code> parameter. The response includes a <code>nextToken</code> string. To get the next page of results, run the request again and specify the string for the <code>nextToken</code> parameter.</p>',
        operationId: 'ListDiscoveredResources',
      },
    },
  )
