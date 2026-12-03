import { Elysia } from 'elysia'
import {
  BaselineIdSchema,
  GetDefaultPatchBaselineRequestSchema,
  GetDefaultPatchBaselineResultSchema,
  InternalServerErrorSchema,
  OperatingSystemSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmGetdefaultpatchbaselineModel } from './model'

export const xAmzTargetAmazonssmGetdefaultpatchbaseline = new Elysia()
  .model({
    BaselineId: BaselineIdSchema,
    GetDefaultPatchBaselineRequest: GetDefaultPatchBaselineRequestSchema,
    GetDefaultPatchBaselineResult: GetDefaultPatchBaselineResultSchema,
    InternalServerError: InternalServerErrorSchema,
    OperatingSystem: OperatingSystemSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.GetDefaultPatchBaseline', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmGetdefaultpatchbaselineModel.GetDefaultPatchBaselineHeaders,
    body: 'GetDefaultPatchBaselineRequest',
    response: { 200: 'GetDefaultPatchBaselineResult', 480: 'InternalServerError' },
    detail: {
      tags: [],
      description:
        "<p>Retrieves the default patch baseline. Amazon Web Services Systems Manager supports creating multiple default patch baselines. For example, you can create a default patch baseline for each operating system.</p> <p>If you don't specify an operating system value, the default patch baseline for Windows is returned.</p>",
      operationId: 'GetDefaultPatchBaseline',
    },
  })
