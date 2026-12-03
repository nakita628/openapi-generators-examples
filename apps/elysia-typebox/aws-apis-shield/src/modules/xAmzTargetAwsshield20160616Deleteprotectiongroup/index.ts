import { Elysia } from 'elysia'
import {
  DeleteProtectionGroupRequestSchema,
  DeleteProtectionGroupResponseSchema,
  InternalErrorExceptionSchema,
  OptimisticLockExceptionSchema,
  ProtectionGroupIdSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616DeleteprotectiongroupModel } from './model'

export const xAmzTargetAwsshield20160616Deleteprotectiongroup = new Elysia()
  .model({
    DeleteProtectionGroupRequest: DeleteProtectionGroupRequestSchema,
    DeleteProtectionGroupResponse: DeleteProtectionGroupResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    OptimisticLockException: OptimisticLockExceptionSchema,
    ProtectionGroupId: ProtectionGroupIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSShield_20160616.DeleteProtectionGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsshield20160616DeleteprotectiongroupModel.DeleteProtectionGroupHeaders,
    body: 'DeleteProtectionGroupRequest',
    response: {
      200: 'DeleteProtectionGroupResponse',
      480: 'InternalErrorException',
      481: 'OptimisticLockException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Removes the specified protection group.',
      operationId: 'DeleteProtectionGroup',
    },
  })
