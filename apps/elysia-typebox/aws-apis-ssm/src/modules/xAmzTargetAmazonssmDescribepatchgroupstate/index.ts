import { Elysia } from 'elysia'
import {
  DescribePatchGroupStateRequestSchema,
  DescribePatchGroupStateResultSchema,
  InstancesCountSchema,
  IntegerSchema,
  InternalServerErrorSchema,
  InvalidNextTokenSchema,
  PatchGroupSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmDescribepatchgroupstateModel } from './model'

export const xAmzTargetAmazonssmDescribepatchgroupstate = new Elysia()
  .model({
    DescribePatchGroupStateRequest: DescribePatchGroupStateRequestSchema,
    DescribePatchGroupStateResult: DescribePatchGroupStateResultSchema,
    InstancesCount: InstancesCountSchema,
    Integer: IntegerSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidNextToken: InvalidNextTokenSchema,
    PatchGroup: PatchGroupSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.DescribePatchGroupState', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmDescribepatchgroupstateModel.DescribePatchGroupStateHeaders,
    body: 'DescribePatchGroupStateRequest',
    response: {
      200: 'DescribePatchGroupStateResult',
      480: 'InternalServerError',
      481: 'InvalidNextToken',
    },
    detail: {
      tags: [],
      description:
        'Returns high-level aggregated patch compliance state information for a patch group.',
      operationId: 'DescribePatchGroupState',
    },
  })
