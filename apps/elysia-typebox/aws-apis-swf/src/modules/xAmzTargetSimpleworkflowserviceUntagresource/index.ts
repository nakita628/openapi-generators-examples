import { Elysia, t } from 'elysia'
import {
  ArnSchema,
  LimitExceededFaultSchema,
  OperationNotPermittedFaultSchema,
  ResourceTagKeySchema,
  ResourceTagKeyListSchema,
  UnknownResourceFaultSchema,
  UntagResourceInputSchema,
} from '../../components/schemas'
import { XAmzTargetSimpleworkflowserviceUntagresourceModel } from './model'

export const xAmzTargetSimpleworkflowserviceUntagresource = new Elysia()
  .model({
    Arn: ArnSchema,
    LimitExceededFault: LimitExceededFaultSchema,
    OperationNotPermittedFault: OperationNotPermittedFaultSchema,
    ResourceTagKey: ResourceTagKeySchema,
    ResourceTagKeyList: ResourceTagKeyListSchema,
    UnknownResourceFault: UnknownResourceFaultSchema,
    UntagResourceInput: UntagResourceInputSchema,
  })
  .post('/#X-Amz-Target=SimpleWorkflowService.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSimpleworkflowserviceUntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceInput',
    response: {
      200: t.Void(),
      480: 'UnknownResourceFault',
      481: 'LimitExceededFault',
      482: 'OperationNotPermittedFault',
    },
    detail: {
      tags: [],
      description: 'Remove a tag from a Amazon SWF domain.',
      operationId: 'UntagResource',
    },
  })
