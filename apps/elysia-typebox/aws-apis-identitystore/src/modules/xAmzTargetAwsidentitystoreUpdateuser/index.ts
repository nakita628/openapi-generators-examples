import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AttributeOperationSchema,
  AttributeOperationsSchema,
  AttributePathSchema,
  AttributeValueSchema,
  ConflictExceptionSchema,
  IdentityStoreIdSchema,
  InternalServerExceptionSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateUserRequestSchema,
  UpdateUserResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsidentitystoreUpdateuserModel } from './model'

export const xAmzTargetAwsidentitystoreUpdateuser = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AttributeOperation: AttributeOperationSchema,
    AttributeOperations: AttributeOperationsSchema,
    AttributePath: AttributePathSchema,
    AttributeValue: AttributeValueSchema,
    ConflictException: ConflictExceptionSchema,
    IdentityStoreId: IdentityStoreIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateUserRequest: UpdateUserRequestSchema,
    UpdateUserResponse: UpdateUserResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSIdentityStore.UpdateUser', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsidentitystoreUpdateuserModel.UpdateUserHeaders,
    body: 'UpdateUserRequest',
    response: {
      200: 'UpdateUserResponse',
      480: 'ResourceNotFoundException',
      481: 'ThrottlingException',
      482: 'AccessDeniedException',
      483: 'ConflictException',
      484: 'InternalServerException',
      485: 'ValidationException',
      486: 'ServiceQuotaExceededException',
    },
    detail: {
      tags: [],
      description:
        'For the specified user in the specified identity store, updates the user metadata and attributes.',
      operationId: 'UpdateUser',
    },
  })
