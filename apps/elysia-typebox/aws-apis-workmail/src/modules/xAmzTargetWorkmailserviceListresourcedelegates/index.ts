import { Elysia } from 'elysia'
import {
  DelegateSchema,
  EntityNotFoundExceptionSchema,
  EntityStateExceptionSchema,
  InvalidParameterExceptionSchema,
  ListResourceDelegatesRequestSchema,
  ListResourceDelegatesResponseSchema,
  MaxResultsSchema,
  MemberTypeSchema,
  NextTokenSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  ResourceDelegatesSchema,
  StringSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceListresourcedelegatesModel } from './model'

export const xAmzTargetWorkmailserviceListresourcedelegates = new Elysia()
  .model({
    Delegate: DelegateSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    EntityStateException: EntityStateExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListResourceDelegatesRequest: ListResourceDelegatesRequestSchema,
    ListResourceDelegatesResponse: ListResourceDelegatesResponseSchema,
    MaxResults: MaxResultsSchema,
    MemberType: MemberTypeSchema,
    NextToken: NextTokenSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    ResourceDelegates: ResourceDelegatesSchema,
    String: StringSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.ListResourceDelegates', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetWorkmailserviceListresourcedelegatesModel.ListResourceDelegatesQuery,
    headers: XAmzTargetWorkmailserviceListresourcedelegatesModel.ListResourceDelegatesHeaders,
    body: 'ListResourceDelegatesRequest',
    response: {
      200: 'ListResourceDelegatesResponse',
      480: 'EntityNotFoundException',
      481: 'EntityStateException',
      482: 'InvalidParameterException',
      483: 'OrganizationNotFoundException',
      484: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description:
        'Lists the delegates associated with a resource. Users and groups can be resource delegates and answer requests on behalf of the resource.',
      operationId: 'ListResourceDelegates',
    },
  })
