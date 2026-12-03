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
  UpdateGroupRequestSchema,
  UpdateGroupResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsidentitystoreUpdategroupModel } from './model'

export const xAmzTargetAwsidentitystoreUpdategroup = new Elysia()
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
    UpdateGroupRequest: UpdateGroupRequestSchema,
    UpdateGroupResponse: UpdateGroupResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSIdentityStore.UpdateGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsidentitystoreUpdategroupModel.UpdateGroupHeaders,
    body: 'UpdateGroupRequest',
    response: {
      200: 'UpdateGroupResponse',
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
        'For the specified group in the specified identity store, updates the group metadata and attributes.',
      operationId: 'UpdateGroup',
    },
  })
