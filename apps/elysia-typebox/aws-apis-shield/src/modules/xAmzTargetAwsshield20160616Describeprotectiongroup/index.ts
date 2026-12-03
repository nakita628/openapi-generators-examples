import { Elysia } from 'elysia'
import {
  DescribeProtectionGroupRequestSchema,
  DescribeProtectionGroupResponseSchema,
  InternalErrorExceptionSchema,
  ProtectedResourceTypeSchema,
  ProtectionGroupSchema,
  ProtectionGroupAggregationSchema,
  ProtectionGroupIdSchema,
  ProtectionGroupMembersSchema,
  ProtectionGroupPatternSchema,
  ResourceArnSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616DescribeprotectiongroupModel } from './model'

export const xAmzTargetAwsshield20160616Describeprotectiongroup = new Elysia()
  .model({
    DescribeProtectionGroupRequest: DescribeProtectionGroupRequestSchema,
    DescribeProtectionGroupResponse: DescribeProtectionGroupResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    ProtectedResourceType: ProtectedResourceTypeSchema,
    ProtectionGroup: ProtectionGroupSchema,
    ProtectionGroupAggregation: ProtectionGroupAggregationSchema,
    ProtectionGroupId: ProtectionGroupIdSchema,
    ProtectionGroupMembers: ProtectionGroupMembersSchema,
    ProtectionGroupPattern: ProtectionGroupPatternSchema,
    ResourceArn: ResourceArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSShield_20160616.DescribeProtectionGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsshield20160616DescribeprotectiongroupModel.DescribeProtectionGroupHeaders,
    body: 'DescribeProtectionGroupRequest',
    response: {
      200: 'DescribeProtectionGroupResponse',
      480: 'InternalErrorException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Returns the specification for the specified protection group.',
      operationId: 'DescribeProtectionGroup',
    },
  })
