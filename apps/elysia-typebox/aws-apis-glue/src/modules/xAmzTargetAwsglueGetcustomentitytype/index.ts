import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ContextWordsSchema,
  EntityNotFoundExceptionSchema,
  GetCustomEntityTypeRequestSchema,
  GetCustomEntityTypeResponseSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueGetcustomentitytypeModel } from './model'

export const xAmzTargetAwsglueGetcustomentitytype = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ContextWords: ContextWordsSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GetCustomEntityTypeRequest: GetCustomEntityTypeRequestSchema,
    GetCustomEntityTypeResponse: GetCustomEntityTypeResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.GetCustomEntityType', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueGetcustomentitytypeModel.GetCustomEntityTypeHeaders,
    body: 'GetCustomEntityTypeRequest',
    response: {
      200: 'GetCustomEntityTypeResponse',
      480: 'EntityNotFoundException',
      481: 'AccessDeniedException',
      482: 'InternalServiceException',
      483: 'InvalidInputException',
      484: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the details of a custom pattern by specifying its name.',
      operationId: 'GetCustomEntityType',
    },
  })
