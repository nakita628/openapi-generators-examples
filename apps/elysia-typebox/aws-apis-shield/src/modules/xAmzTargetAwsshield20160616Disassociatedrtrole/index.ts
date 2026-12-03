import { Elysia } from 'elysia'
import {
  DisassociateDRTRoleRequestSchema,
  DisassociateDRTRoleResponseSchema,
  InternalErrorExceptionSchema,
  InvalidOperationExceptionSchema,
  OptimisticLockExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616DisassociatedrtroleModel } from './model'

export const xAmzTargetAwsshield20160616Disassociatedrtrole = new Elysia()
  .model({
    DisassociateDRTRoleRequest: DisassociateDRTRoleRequestSchema,
    DisassociateDRTRoleResponse: DisassociateDRTRoleResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    OptimisticLockException: OptimisticLockExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSShield_20160616.DisassociateDRTRole', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsshield20160616DisassociatedrtroleModel.DisassociateDRTRoleHeaders,
    body: 'DisassociateDRTRoleRequest',
    response: {
      200: 'DisassociateDRTRoleResponse',
      480: 'InternalErrorException',
      481: 'InvalidOperationException',
      482: 'OptimisticLockException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        "Removes the Shield Response Team's (SRT) access to your Amazon Web Services account.",
      operationId: 'DisassociateDRTRole',
    },
  })
