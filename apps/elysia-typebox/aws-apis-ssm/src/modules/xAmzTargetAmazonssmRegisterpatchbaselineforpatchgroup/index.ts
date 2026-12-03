import { Elysia } from 'elysia'
import {
  AlreadyExistsExceptionSchema,
  BaselineIdSchema,
  DoesNotExistExceptionSchema,
  InternalServerErrorSchema,
  InvalidResourceIdSchema,
  PatchGroupSchema,
  RegisterPatchBaselineForPatchGroupRequestSchema,
  RegisterPatchBaselineForPatchGroupResultSchema,
  ResourceLimitExceededExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmRegisterpatchbaselineforpatchgroupModel } from './model'

export const xAmzTargetAmazonssmRegisterpatchbaselineforpatchgroup = new Elysia()
  .model({
    AlreadyExistsException: AlreadyExistsExceptionSchema,
    BaselineId: BaselineIdSchema,
    DoesNotExistException: DoesNotExistExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidResourceId: InvalidResourceIdSchema,
    PatchGroup: PatchGroupSchema,
    RegisterPatchBaselineForPatchGroupRequest: RegisterPatchBaselineForPatchGroupRequestSchema,
    RegisterPatchBaselineForPatchGroupResult: RegisterPatchBaselineForPatchGroupResultSchema,
    ResourceLimitExceededException: ResourceLimitExceededExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.RegisterPatchBaselineForPatchGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazonssmRegisterpatchbaselineforpatchgroupModel.RegisterPatchBaselineForPatchGroupHeaders,
    body: 'RegisterPatchBaselineForPatchGroupRequest',
    response: {
      200: 'RegisterPatchBaselineForPatchGroupResult',
      480: 'AlreadyExistsException',
      481: 'DoesNotExistException',
      482: 'InvalidResourceId',
      483: 'ResourceLimitExceededException',
      484: 'InternalServerError',
    },
    detail: {
      tags: [],
      description: 'Registers a patch baseline for a patch group.',
      operationId: 'RegisterPatchBaselineForPatchGroup',
    },
  })
