import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeleteCustomEntityTypeRequestSchema,
  DeleteCustomEntityTypeResponseSchema,
  EntityNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueDeletecustomentitytypeModel } from './model'

export const xAmzTargetAwsglueDeletecustomentitytype = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeleteCustomEntityTypeRequest: DeleteCustomEntityTypeRequestSchema,
    DeleteCustomEntityTypeResponse: DeleteCustomEntityTypeResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.DeleteCustomEntityType', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueDeletecustomentitytypeModel.DeleteCustomEntityTypeHeaders,
    body: 'DeleteCustomEntityTypeRequest',
    response: {
      200: 'DeleteCustomEntityTypeResponse',
      480: 'EntityNotFoundException',
      481: 'AccessDeniedException',
      482: 'InternalServiceException',
      483: 'InvalidInputException',
      484: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description: 'Deletes a custom pattern by specifying its name.',
      operationId: 'DeleteCustomEntityType',
    },
  })
