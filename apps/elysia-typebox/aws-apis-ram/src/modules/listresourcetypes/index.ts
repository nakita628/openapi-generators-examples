import { Elysia } from 'elysia'
import {
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  ListResourceTypesResponseSchema,
  ResourceRegionScopeSchema,
  ServerInternalExceptionSchema,
  ServiceNameAndResourceTypeSchema,
  ServiceNameAndResourceTypeListSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { ListresourcetypesModel } from './model'

export const listresourcetypes = new Elysia()
  .model({
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListResourceTypesResponse: ListResourceTypesResponseSchema,
    ResourceRegionScope: ResourceRegionScopeSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    ServiceNameAndResourceType: ServiceNameAndResourceTypeSchema,
    ServiceNameAndResourceTypeList: ServiceNameAndResourceTypeListSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
  })
  .post('/listresourcetypes', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListresourcetypesModel.ListResourceTypesQuery,
    headers: ListresourcetypesModel.ListResourceTypesHeaders,
    body: ListresourcetypesModel.ListResourceTypesBody,
    response: {
      200: 'ListResourceTypesResponse',
      480: 'InvalidNextTokenException',
      481: 'InvalidParameterException',
      482: 'ServerInternalException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description: 'Lists the resource types that can be shared by RAM.',
      operationId: 'ListResourceTypes',
    },
  })
