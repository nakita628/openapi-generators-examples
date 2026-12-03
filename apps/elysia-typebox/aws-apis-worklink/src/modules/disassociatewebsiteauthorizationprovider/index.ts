import { Elysia } from 'elysia'
import {
  DisassociateWebsiteAuthorizationProviderResponseSchema,
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { DisassociatewebsiteauthorizationproviderModel } from './model'

export const disassociatewebsiteauthorizationprovider = new Elysia()
  .model({
    DisassociateWebsiteAuthorizationProviderResponse:
      DisassociateWebsiteAuthorizationProviderResponseSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/disassociateWebsiteAuthorizationProvider', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      DisassociatewebsiteauthorizationproviderModel.DisassociateWebsiteAuthorizationProviderHeaders,
    body: DisassociatewebsiteauthorizationproviderModel.DisassociateWebsiteAuthorizationProviderBody,
    response: {
      200: 'DisassociateWebsiteAuthorizationProviderResponse',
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
        "Disassociates a website authorization provider from a specified fleet. After the disassociation, users can't load any associated websites that require this authorization provider.",
      operationId: 'DisassociateWebsiteAuthorizationProvider',
    },
  })
