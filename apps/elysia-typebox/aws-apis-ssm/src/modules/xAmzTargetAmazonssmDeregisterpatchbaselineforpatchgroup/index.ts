import { Elysia } from 'elysia'
import {
  BaselineIdSchema,
  DeregisterPatchBaselineForPatchGroupRequestSchema,
  DeregisterPatchBaselineForPatchGroupResultSchema,
  InternalServerErrorSchema,
  InvalidResourceIdSchema,
  PatchGroupSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmDeregisterpatchbaselineforpatchgroupModel } from './model'

export const xAmzTargetAmazonssmDeregisterpatchbaselineforpatchgroup = new Elysia()
  .model({
    BaselineId: BaselineIdSchema,
    DeregisterPatchBaselineForPatchGroupRequest: DeregisterPatchBaselineForPatchGroupRequestSchema,
    DeregisterPatchBaselineForPatchGroupResult: DeregisterPatchBaselineForPatchGroupResultSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidResourceId: InvalidResourceIdSchema,
    PatchGroup: PatchGroupSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonSSM.DeregisterPatchBaselineForPatchGroup',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonssmDeregisterpatchbaselineforpatchgroupModel.DeregisterPatchBaselineForPatchGroupHeaders,
      body: 'DeregisterPatchBaselineForPatchGroupRequest',
      response: {
        200: 'DeregisterPatchBaselineForPatchGroupResult',
        480: 'InvalidResourceId',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description: 'Removes a patch group from a patch baseline.',
        operationId: 'DeregisterPatchBaselineForPatchGroup',
      },
    },
  )
