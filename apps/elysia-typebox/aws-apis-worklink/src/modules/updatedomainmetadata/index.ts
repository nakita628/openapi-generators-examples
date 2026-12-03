import { Elysia } from 'elysia'
import {
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
  UpdateDomainMetadataResponseSchema,
} from '../../components/schemas'
import { UpdatedomainmetadataModel } from './model'

export const updatedomainmetadata = new Elysia()
  .model({
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    UpdateDomainMetadataResponse: UpdateDomainMetadataResponseSchema,
  })
  .post('/updateDomainMetadata', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdatedomainmetadataModel.UpdateDomainMetadataHeaders,
    body: UpdatedomainmetadataModel.UpdateDomainMetadataBody,
    response: {
      200: 'UpdateDomainMetadataResponse',
      480: 'UnauthorizedException',
      481: 'InternalServerErrorException',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Updates domain metadata, such as DisplayName.',
      operationId: 'UpdateDomainMetadata',
    },
  })
