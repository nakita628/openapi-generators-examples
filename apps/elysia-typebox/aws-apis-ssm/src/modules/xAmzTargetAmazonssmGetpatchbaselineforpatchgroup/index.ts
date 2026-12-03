import { Elysia } from 'elysia'
import {
  BaselineIdSchema,
  GetPatchBaselineForPatchGroupRequestSchema,
  GetPatchBaselineForPatchGroupResultSchema,
  InternalServerErrorSchema,
  OperatingSystemSchema,
  PatchGroupSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmGetpatchbaselineforpatchgroupModel } from './model'

export const xAmzTargetAmazonssmGetpatchbaselineforpatchgroup = new Elysia()
  .model({
    BaselineId: BaselineIdSchema,
    GetPatchBaselineForPatchGroupRequest: GetPatchBaselineForPatchGroupRequestSchema,
    GetPatchBaselineForPatchGroupResult: GetPatchBaselineForPatchGroupResultSchema,
    InternalServerError: InternalServerErrorSchema,
    OperatingSystem: OperatingSystemSchema,
    PatchGroup: PatchGroupSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.GetPatchBaselineForPatchGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazonssmGetpatchbaselineforpatchgroupModel.GetPatchBaselineForPatchGroupHeaders,
    body: 'GetPatchBaselineForPatchGroupRequest',
    response: { 200: 'GetPatchBaselineForPatchGroupResult', 480: 'InternalServerError' },
    detail: {
      tags: [],
      description:
        'Retrieves the patch baseline that should be used for the specified patch group.',
      operationId: 'GetPatchBaselineForPatchGroup',
    },
  })
