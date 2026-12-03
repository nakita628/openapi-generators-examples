import { Elysia } from 'elysia'
import {
  AuthorizerArnSchema,
  AuthorizerNameSchema,
  AuthorizerSummarySchema,
  AuthorizersSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ListAuthorizersResponseSchema,
  MarkerSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { AuthorizersModel } from './model'

export const authorizers = new Elysia()
  .model({
    AuthorizerArn: AuthorizerArnSchema,
    AuthorizerName: AuthorizerNameSchema,
    AuthorizerSummary: AuthorizerSummarySchema,
    Authorizers: AuthorizersSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListAuthorizersResponse: ListAuthorizersResponseSchema,
    Marker: MarkerSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .get('/authorizers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AuthorizersModel.ListAuthorizersQuery,
    headers: AuthorizersModel.ListAuthorizersHeaders,
    response: {
      200: 'ListAuthorizersResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'UnauthorizedException',
      483: 'ServiceUnavailableException',
      484: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the authorizers registered in your account.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListAuthorizers</a> action.</p>',
      operationId: 'ListAuthorizers',
    },
  })
