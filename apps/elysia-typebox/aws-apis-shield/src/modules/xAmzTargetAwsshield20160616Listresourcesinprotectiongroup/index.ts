import { Elysia } from 'elysia'
import {
  InternalErrorExceptionSchema,
  InvalidPaginationTokenExceptionSchema,
  ListResourcesInProtectionGroupRequestSchema,
  ListResourcesInProtectionGroupResponseSchema,
  MaxResultsSchema,
  ProtectionGroupIdSchema,
  ResourceArnSchema,
  ResourceArnListSchema,
  ResourceNotFoundExceptionSchema,
  TokenSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616ListresourcesinprotectiongroupModel } from './model'

export const xAmzTargetAwsshield20160616Listresourcesinprotectiongroup = new Elysia()
  .model({
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidPaginationTokenException: InvalidPaginationTokenExceptionSchema,
    ListResourcesInProtectionGroupRequest: ListResourcesInProtectionGroupRequestSchema,
    ListResourcesInProtectionGroupResponse: ListResourcesInProtectionGroupResponseSchema,
    MaxResults: MaxResultsSchema,
    ProtectionGroupId: ProtectionGroupIdSchema,
    ResourceArn: ResourceArnSchema,
    ResourceArnList: ResourceArnListSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Token: TokenSchema,
  })
  .post(
    '/#X-Amz-Target=AWSShield_20160616.ListResourcesInProtectionGroup',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsshield20160616ListresourcesinprotectiongroupModel.ListResourcesInProtectionGroupQuery,
      headers:
        XAmzTargetAwsshield20160616ListresourcesinprotectiongroupModel.ListResourcesInProtectionGroupHeaders,
      body: 'ListResourcesInProtectionGroupRequest',
      response: {
        200: 'ListResourcesInProtectionGroupResponse',
        480: 'InternalErrorException',
        481: 'ResourceNotFoundException',
        482: 'InvalidPaginationTokenException',
      },
      detail: {
        tags: [],
        description: 'Retrieves the resources that are included in the protection group. ',
        operationId: 'ListResourcesInProtectionGroup',
      },
    },
  )
