import { Elysia } from 'elysia'
import {
  EmailAddressSchema,
  EntityStateSchema,
  InvalidParameterExceptionSchema,
  ListResourcesRequestSchema,
  ListResourcesResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  ResourceSchema,
  ResourceNameSchema,
  ResourceTypeSchema,
  ResourcesSchema,
  TimestampSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceListresourcesModel } from './model'

export const xAmzTargetWorkmailserviceListresources = new Elysia()
  .model({
    EmailAddress: EmailAddressSchema,
    EntityState: EntityStateSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListResourcesRequest: ListResourcesRequestSchema,
    ListResourcesResponse: ListResourcesResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    Resource: ResourceSchema,
    ResourceName: ResourceNameSchema,
    ResourceType: ResourceTypeSchema,
    Resources: ResourcesSchema,
    Timestamp: TimestampSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.ListResources', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetWorkmailserviceListresourcesModel.ListResourcesQuery,
    headers: XAmzTargetWorkmailserviceListresourcesModel.ListResourcesHeaders,
    body: 'ListResourcesRequest',
    response: {
      200: 'ListResourcesResponse',
      480: 'InvalidParameterException',
      481: 'OrganizationNotFoundException',
      482: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description: "Returns summaries of the organization's resources.",
      operationId: 'ListResources',
    },
  })
