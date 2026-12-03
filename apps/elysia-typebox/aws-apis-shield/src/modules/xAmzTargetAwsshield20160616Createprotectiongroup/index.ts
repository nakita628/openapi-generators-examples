import { Elysia } from 'elysia'
import {
  CreateProtectionGroupRequestSchema,
  CreateProtectionGroupResponseSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  LimitsExceededExceptionSchema,
  OptimisticLockExceptionSchema,
  ProtectedResourceTypeSchema,
  ProtectionGroupAggregationSchema,
  ProtectionGroupIdSchema,
  ProtectionGroupMembersSchema,
  ProtectionGroupPatternSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceArnSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616CreateprotectiongroupModel } from './model'

export const xAmzTargetAwsshield20160616Createprotectiongroup = new Elysia()
  .model({
    CreateProtectionGroupRequest: CreateProtectionGroupRequestSchema,
    CreateProtectionGroupResponse: CreateProtectionGroupResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitsExceededException: LimitsExceededExceptionSchema,
    OptimisticLockException: OptimisticLockExceptionSchema,
    ProtectedResourceType: ProtectedResourceTypeSchema,
    ProtectionGroupAggregation: ProtectionGroupAggregationSchema,
    ProtectionGroupId: ProtectionGroupIdSchema,
    ProtectionGroupMembers: ProtectionGroupMembersSchema,
    ProtectionGroupPattern: ProtectionGroupPatternSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceArn: ResourceArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=AWSShield_20160616.CreateProtectionGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsshield20160616CreateprotectiongroupModel.CreateProtectionGroupHeaders,
    body: 'CreateProtectionGroupRequest',
    response: {
      200: 'CreateProtectionGroupResponse',
      480: 'InternalErrorException',
      481: 'ResourceAlreadyExistsException',
      482: 'OptimisticLockException',
      483: 'ResourceNotFoundException',
      484: 'InvalidParameterException',
      485: 'LimitsExceededException',
    },
    detail: {
      tags: [],
      description:
        'Creates a grouping of protected resources so they can be handled as a collective. This resource grouping improves the accuracy of detection and reduces false positives. ',
      operationId: 'CreateProtectionGroup',
    },
  })
