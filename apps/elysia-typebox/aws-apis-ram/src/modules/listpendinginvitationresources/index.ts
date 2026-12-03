import { Elysia } from 'elysia'
import {
  DateTimeSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  ListPendingInvitationResourcesResponseSchema,
  MalformedArnExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  ResourceSchema,
  ResourceListSchema,
  ResourceRegionScopeSchema,
  ResourceShareInvitationAlreadyRejectedExceptionSchema,
  ResourceShareInvitationArnNotFoundExceptionSchema,
  ResourceShareInvitationExpiredExceptionSchema,
  ResourceStatusSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { ListpendinginvitationresourcesModel } from './model'

export const listpendinginvitationresources = new Elysia()
  .model({
    DateTime: DateTimeSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListPendingInvitationResourcesResponse: ListPendingInvitationResourcesResponseSchema,
    MalformedArnException: MalformedArnExceptionSchema,
    MissingRequiredParameterException: MissingRequiredParameterExceptionSchema,
    Resource: ResourceSchema,
    ResourceList: ResourceListSchema,
    ResourceRegionScope: ResourceRegionScopeSchema,
    ResourceShareInvitationAlreadyRejectedException:
      ResourceShareInvitationAlreadyRejectedExceptionSchema,
    ResourceShareInvitationArnNotFoundException: ResourceShareInvitationArnNotFoundExceptionSchema,
    ResourceShareInvitationExpiredException: ResourceShareInvitationExpiredExceptionSchema,
    ResourceStatus: ResourceStatusSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
  })
  .post('/listpendinginvitationresources', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListpendinginvitationresourcesModel.ListPendingInvitationResourcesQuery,
    headers: ListpendinginvitationresourcesModel.ListPendingInvitationResourcesHeaders,
    body: ListpendinginvitationresourcesModel.ListPendingInvitationResourcesBody,
    response: {
      200: 'ListPendingInvitationResourcesResponse',
      480: 'MalformedArnException',
      481: 'InvalidNextTokenException',
      482: 'InvalidParameterException',
      483: 'ServerInternalException',
      484: 'ServiceUnavailableException',
      485: 'ResourceShareInvitationArnNotFoundException',
      486: 'MissingRequiredParameterException',
      487: 'ResourceShareInvitationAlreadyRejectedException',
      488: 'ResourceShareInvitationExpiredException',
    },
    detail: {
      tags: [],
      description:
        "Lists the resources in a resource share that is shared with you but for which the invitation is still <code>PENDING</code>. That means that you haven't accepted or rejected the invitation and the invitation hasn't expired.",
      operationId: 'ListPendingInvitationResources',
    },
  })
