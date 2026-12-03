import { Elysia } from 'elysia'
import {
  AWSAccountIdSchema,
  AWSAccountIdListSchema,
  DiscoveredResourceSchema,
  DiscoveredResourceListSchema,
  IdentifierSchema,
  InternalErrorExceptionSchema,
  InvalidInputExceptionSchema,
  InvalidOperationExceptionSchema,
  ListDiscoveredResourcesRequestSchema,
  ListDiscoveredResourcesResponseSchema,
  PaginationMaxResultsSchema,
  PaginationTokenSchema,
  ResourceNameSchema,
  ResourceTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101ListdiscoveredresourcesModel } from './model'

export const xAmzTargetAwsfms20180101Listdiscoveredresources = new Elysia()
  .model({
    AWSAccountId: AWSAccountIdSchema,
    AWSAccountIdList: AWSAccountIdListSchema,
    DiscoveredResource: DiscoveredResourceSchema,
    DiscoveredResourceList: DiscoveredResourceListSchema,
    Identifier: IdentifierSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    ListDiscoveredResourcesRequest: ListDiscoveredResourcesRequestSchema,
    ListDiscoveredResourcesResponse: ListDiscoveredResourcesResponseSchema,
    PaginationMaxResults: PaginationMaxResultsSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceName: ResourceNameSchema,
    ResourceType: ResourceTypeSchema,
  })
  .post('/#X-Amz-Target=AWSFMS_20180101.ListDiscoveredResources', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsfms20180101ListdiscoveredresourcesModel.ListDiscoveredResourcesHeaders,
    body: 'ListDiscoveredResourcesRequest',
    response: {
      200: 'ListDiscoveredResourcesResponse',
      480: 'InvalidOperationException',
      481: 'InvalidInputException',
      482: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description:
        "Returns an array of resources in the organization's accounts that are available to be associated with a resource set.",
      operationId: 'ListDiscoveredResources',
    },
  })
