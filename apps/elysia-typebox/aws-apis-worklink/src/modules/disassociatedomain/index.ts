import { Elysia } from 'elysia'
import {
  DisassociateDomainResponseSchema,
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { DisassociatedomainModel } from './model'

export const disassociatedomain = new Elysia()
  .model({
    DisassociateDomainResponse: DisassociateDomainResponseSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/disassociateDomain', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DisassociatedomainModel.DisassociateDomainHeaders,
    body: DisassociatedomainModel.DisassociateDomainBody,
    response: {
      200: 'DisassociateDomainResponse',
      480: 'UnauthorizedException',
      481: 'InternalServerErrorException',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Disassociates a domain from Amazon WorkLink. End users lose the ability to access the domain with Amazon WorkLink. ',
      operationId: 'DisassociateDomain',
    },
  })
