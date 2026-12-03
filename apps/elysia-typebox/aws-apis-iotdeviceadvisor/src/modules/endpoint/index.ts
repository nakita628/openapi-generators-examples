import { Elysia } from 'elysia'
import {
  EndpointSchema,
  GetEndpointResponseSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { EndpointModel } from './model'

export const endpoint = new Elysia()
  .model({
    Endpoint: EndpointSchema,
    GetEndpointResponse: GetEndpointResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/endpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: EndpointModel.GetEndpointQuery,
    headers: EndpointModel.GetEndpointHeaders,
    response: {
      200: 'GetEndpointResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Gets information about an Device Advisor endpoint.',
      operationId: 'GetEndpoint',
    },
  })
