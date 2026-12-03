import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  CreateGroupRequestSchema,
  CreateGroupResponseSchema,
  GroupDisplayNameSchema,
  IdentityStoreIdSchema,
  InternalServerExceptionSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  SensitiveStringTypeSchema,
  ServiceQuotaExceededExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsidentitystoreCreategroupModel } from './model'

export const xAmzTargetAwsidentitystoreCreategroup = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    CreateGroupRequest: CreateGroupRequestSchema,
    CreateGroupResponse: CreateGroupResponseSchema,
    GroupDisplayName: GroupDisplayNameSchema,
    IdentityStoreId: IdentityStoreIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SensitiveStringType: SensitiveStringTypeSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSIdentityStore.CreateGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsidentitystoreCreategroupModel.CreateGroupHeaders,
    body: 'CreateGroupRequest',
    response: {
      200: 'CreateGroupResponse',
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
      description: 'Creates a group within the specified identity store.',
      operationId: 'CreateGroup',
    },
  })
