import { Elysia } from 'elysia'
import {
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RestoreDomainAccessResponseSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { RestoredomainaccessModel } from './model'

export const restoredomainaccess = new Elysia()
  .model({
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RestoreDomainAccessResponse: RestoreDomainAccessResponseSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/restoreDomainAccess', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RestoredomainaccessModel.RestoreDomainAccessHeaders,
    body: RestoredomainaccessModel.RestoreDomainAccessBody,
    response: {
      200: 'RestoreDomainAccessResponse',
      480: 'UnauthorizedException',
      481: 'InternalServerErrorException',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Moves a domain to ACTIVE status if it was in the INACTIVE status.',
      operationId: 'RestoreDomainAccess',
    },
  })
