import { Elysia } from 'elysia'
import {
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  OptimisticLockExceptionSchema,
  ProtectedResourceTypeSchema,
  ProtectionGroupAggregationSchema,
  ProtectionGroupIdSchema,
  ProtectionGroupMembersSchema,
  ProtectionGroupPatternSchema,
  ResourceArnSchema,
  ResourceNotFoundExceptionSchema,
  UpdateProtectionGroupRequestSchema,
  UpdateProtectionGroupResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616UpdateprotectiongroupModel } from './model'

export const xAmzTargetAwsshield20160616Updateprotectiongroup = new Elysia()
  .model({
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OptimisticLockException: OptimisticLockExceptionSchema,
    ProtectedResourceType: ProtectedResourceTypeSchema,
    ProtectionGroupAggregation: ProtectionGroupAggregationSchema,
    ProtectionGroupId: ProtectionGroupIdSchema,
    ProtectionGroupMembers: ProtectionGroupMembersSchema,
    ProtectionGroupPattern: ProtectionGroupPatternSchema,
    ResourceArn: ResourceArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UpdateProtectionGroupRequest: UpdateProtectionGroupRequestSchema,
    UpdateProtectionGroupResponse: UpdateProtectionGroupResponseSchema,
  })
  .post('/#X-Amz-Target=AWSShield_20160616.UpdateProtectionGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsshield20160616UpdateprotectiongroupModel.UpdateProtectionGroupHeaders,
    body: 'UpdateProtectionGroupRequest',
    response: {
      200: 'UpdateProtectionGroupResponse',
      480: 'InternalErrorException',
      481: 'ResourceNotFoundException',
      482: 'OptimisticLockException',
      483: 'InvalidParameterException',
    },
    detail: {
      tags: [],
      description:
        'Updates an existing protection group. A protection group is a grouping of protected resources so they can be handled as a collective. This resource grouping improves the accuracy of detection and reduces false positives. ',
      operationId: 'UpdateProtectionGroup',
    },
  })
