import { Elysia } from 'elysia'
import {
  AssociateDomainResponseSchema,
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { AssociatedomainModel } from './model'

export const associatedomain = new Elysia()
  .model({
    AssociateDomainResponse: AssociateDomainResponseSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/associateDomain', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AssociatedomainModel.AssociateDomainHeaders,
    body: AssociatedomainModel.AssociateDomainBody,
    response: {
      200: 'AssociateDomainResponse',
      480: 'UnauthorizedException',
      481: 'InternalServerErrorException',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'ResourceAlreadyExistsException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Specifies a domain to be associated to Amazon WorkLink.',
      operationId: 'AssociateDomain',
    },
  })
