import { Elysia } from 'elysia'
import {
  DeleteProtectionRequestSchema,
  DeleteProtectionResponseSchema,
  InternalErrorExceptionSchema,
  OptimisticLockExceptionSchema,
  ProtectionIdSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616DeleteprotectionModel } from './model'

export const xAmzTargetAwsshield20160616Deleteprotection = new Elysia()
  .model({
    DeleteProtectionRequest: DeleteProtectionRequestSchema,
    DeleteProtectionResponse: DeleteProtectionResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    OptimisticLockException: OptimisticLockExceptionSchema,
    ProtectionId: ProtectionIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSShield_20160616.DeleteProtection', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsshield20160616DeleteprotectionModel.DeleteProtectionHeaders,
    body: 'DeleteProtectionRequest',
    response: {
      200: 'DeleteProtectionResponse',
      480: 'InternalErrorException',
      481: 'ResourceNotFoundException',
      482: 'OptimisticLockException',
    },
    detail: {
      tags: [],
      description: 'Deletes an Shield Advanced <a>Protection</a>.',
      operationId: 'DeleteProtection',
    },
  })
