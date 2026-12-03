import { Elysia } from 'elysia'
import {
  ForbiddenExceptionSchema,
  GetMessagingSessionEndpointResponseSchema,
  MessagingSessionEndpointSchema,
  ServiceFailureExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottledClientExceptionSchema,
  UnauthorizedClientExceptionSchema,
  UrlTypeSchema,
} from '../../components/schemas'
import { EndpointsModel } from './model'

export const endpoints = new Elysia()
  .model({
    ForbiddenException: ForbiddenExceptionSchema,
    GetMessagingSessionEndpointResponse: GetMessagingSessionEndpointResponseSchema,
    MessagingSessionEndpoint: MessagingSessionEndpointSchema,
    ServiceFailureException: ServiceFailureExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottledClientException: ThrottledClientExceptionSchema,
    UnauthorizedClientException: UnauthorizedClientExceptionSchema,
    UrlType: UrlTypeSchema,
  })
  .get('/endpoints/messaging-session', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: EndpointsModel.GetMessagingSessionEndpointHeaders,
    response: {
      200: 'GetMessagingSessionEndpointResponse',
      480: 'UnauthorizedClientException',
      481: 'ForbiddenException',
      482: 'ThrottledClientException',
      483: 'ServiceUnavailableException',
      484: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description: 'The details of the endpoint for the messaging session.',
      operationId: 'GetMessagingSessionEndpoint',
    },
  })
