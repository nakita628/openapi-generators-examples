import { Elysia } from 'elysia'
import {
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
  UpdateFleetMetadataResponseSchema,
} from '../../components/schemas'
import { UpdatefleetmetadataModel } from './model'

export const updatefleetmetadata = new Elysia()
  .model({
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    UpdateFleetMetadataResponse: UpdateFleetMetadataResponseSchema,
  })
  .post('/UpdateFleetMetadata', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdatefleetmetadataModel.UpdateFleetMetadataHeaders,
    body: UpdatefleetmetadataModel.UpdateFleetMetadataBody,
    response: {
      200: 'UpdateFleetMetadataResponse',
      480: 'UnauthorizedException',
      481: 'InternalServerErrorException',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Updates fleet metadata, such as DisplayName.',
      operationId: 'UpdateFleetMetadata',
    },
  })
