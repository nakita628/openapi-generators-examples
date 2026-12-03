import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CreateLFTagResponseSchema,
  EntityNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  LFTagValueSchema,
  OperationTimeoutExceptionSchema,
  ResourceNumberLimitExceededExceptionSchema,
} from '../../components/schemas'
import { CreatelftagModel } from './model'

export const createlftag = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CreateLFTagResponse: CreateLFTagResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LFTagValue: LFTagValueSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    ResourceNumberLimitExceededException: ResourceNumberLimitExceededExceptionSchema,
  })
  .post('/CreateLFTag', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CreatelftagModel.CreateLFTagHeaders,
    body: CreatelftagModel.CreateLFTagBody,
    response: {
      200: 'CreateLFTagResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'ResourceNumberLimitExceededException',
      483: 'InternalServiceException',
      484: 'OperationTimeoutException',
      485: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Creates an LF-tag with the specified name and values.',
      operationId: 'CreateLFTag',
    },
  })
