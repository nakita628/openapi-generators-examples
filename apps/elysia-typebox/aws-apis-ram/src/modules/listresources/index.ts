import { Elysia } from 'elysia'
import {
  DateTimeSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidResourceTypeExceptionSchema,
  ListResourcesResponseSchema,
  MalformedArnExceptionSchema,
  ResourceSchema,
  ResourceListSchema,
  ResourceRegionScopeSchema,
  ResourceStatusSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
  UnknownResourceExceptionSchema,
} from '../../components/schemas'
import { ListresourcesModel } from './model'

export const listresources = new Elysia()
  .model({
    DateTime: DateTimeSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidResourceTypeException: InvalidResourceTypeExceptionSchema,
    ListResourcesResponse: ListResourcesResponseSchema,
    MalformedArnException: MalformedArnExceptionSchema,
    Resource: ResourceSchema,
    ResourceList: ResourceListSchema,
    ResourceRegionScope: ResourceRegionScopeSchema,
    ResourceStatus: ResourceStatusSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
    UnknownResourceException: UnknownResourceExceptionSchema,
  })
  .post('/listresources', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListresourcesModel.ListResourcesQuery,
    headers: ListresourcesModel.ListResourcesHeaders,
    body: ListresourcesModel.ListResourcesBody,
    response: {
      200: 'ListResourcesResponse',
      480: 'InvalidResourceTypeException',
      481: 'UnknownResourceException',
      482: 'MalformedArnException',
      483: 'InvalidNextTokenException',
      484: 'InvalidParameterException',
      485: 'ServerInternalException',
      486: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Lists the resources that you added to a resource share or the resources that are shared with you.',
      operationId: 'ListResources',
    },
  })
