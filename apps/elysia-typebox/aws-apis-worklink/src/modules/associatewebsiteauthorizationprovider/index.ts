import { Elysia } from 'elysia'
import {
  AssociateWebsiteAuthorizationProviderResponseSchema,
  IdSchema,
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { AssociatewebsiteauthorizationproviderModel } from './model'

export const associatewebsiteauthorizationprovider = new Elysia()
  .model({
    AssociateWebsiteAuthorizationProviderResponse:
      AssociateWebsiteAuthorizationProviderResponseSchema,
    Id: IdSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/associateWebsiteAuthorizationProvider', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      AssociatewebsiteauthorizationproviderModel.AssociateWebsiteAuthorizationProviderHeaders,
    body: AssociatewebsiteauthorizationproviderModel.AssociateWebsiteAuthorizationProviderBody,
    response: {
      200: 'AssociateWebsiteAuthorizationProviderResponse',
      480: 'UnauthorizedException',
      481: 'InternalServerErrorException',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'ResourceAlreadyExistsException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Associates a website authorization provider with a specified fleet. This is used to authorize users against associated websites in the company network.',
      operationId: 'AssociateWebsiteAuthorizationProvider',
    },
  })
