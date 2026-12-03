import { Elysia } from 'elysia'
import {
  ArnSchema,
  LimitExceededFaultSchema,
  ListTagsForResourceInputSchema,
  ListTagsForResourceOutputSchema,
  OperationNotPermittedFaultSchema,
  ResourceTagSchema,
  ResourceTagKeySchema,
  ResourceTagListSchema,
  ResourceTagValueSchema,
  UnknownResourceFaultSchema,
} from '../../components/schemas'
import { XAmzTargetSimpleworkflowserviceListtagsforresourceModel } from './model'

export const xAmzTargetSimpleworkflowserviceListtagsforresource = new Elysia()
  .model({
    Arn: ArnSchema,
    LimitExceededFault: LimitExceededFaultSchema,
    ListTagsForResourceInput: ListTagsForResourceInputSchema,
    ListTagsForResourceOutput: ListTagsForResourceOutputSchema,
    OperationNotPermittedFault: OperationNotPermittedFaultSchema,
    ResourceTag: ResourceTagSchema,
    ResourceTagKey: ResourceTagKeySchema,
    ResourceTagList: ResourceTagListSchema,
    ResourceTagValue: ResourceTagValueSchema,
    UnknownResourceFault: UnknownResourceFaultSchema,
  })
  .post('/#X-Amz-Target=SimpleWorkflowService.ListTagsForResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSimpleworkflowserviceListtagsforresourceModel.ListTagsForResourceHeaders,
    body: 'ListTagsForResourceInput',
    response: {
      200: 'ListTagsForResourceOutput',
      480: 'UnknownResourceFault',
      481: 'LimitExceededFault',
      482: 'OperationNotPermittedFault',
    },
    detail: {
      tags: [],
      description: 'List tags for a given domain.',
      operationId: 'ListTagsForResource',
    },
  })
