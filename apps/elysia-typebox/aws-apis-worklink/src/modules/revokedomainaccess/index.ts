import { Elysia } from 'elysia'
import {
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RevokeDomainAccessResponseSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { RevokedomainaccessModel } from './model'

export const revokedomainaccess = new Elysia()
  .model({
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RevokeDomainAccessResponse: RevokeDomainAccessResponseSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/revokeDomainAccess', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RevokedomainaccessModel.RevokeDomainAccessHeaders,
    body: RevokedomainaccessModel.RevokeDomainAccessBody,
    response: {
      200: 'RevokeDomainAccessResponse',
      480: 'UnauthorizedException',
      481: 'InternalServerErrorException',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Moves a domain to INACTIVE status if it was in the ACTIVE status.',
      operationId: 'RevokeDomainAccess',
    },
  })
