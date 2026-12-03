import { Elysia } from 'elysia'
import {
  BaselineIdSchema,
  DeletePatchBaselineRequestSchema,
  DeletePatchBaselineResultSchema,
  InternalServerErrorSchema,
  ResourceInUseExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmDeletepatchbaselineModel } from './model'

export const xAmzTargetAmazonssmDeletepatchbaseline = new Elysia()
  .model({
    BaselineId: BaselineIdSchema,
    DeletePatchBaselineRequest: DeletePatchBaselineRequestSchema,
    DeletePatchBaselineResult: DeletePatchBaselineResultSchema,
    InternalServerError: InternalServerErrorSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.DeletePatchBaseline', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmDeletepatchbaselineModel.DeletePatchBaselineHeaders,
    body: 'DeletePatchBaselineRequest',
    response: {
      200: 'DeletePatchBaselineResult',
      480: 'ResourceInUseException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description: 'Deletes a patch baseline.',
      operationId: 'DeletePatchBaseline',
    },
  })
