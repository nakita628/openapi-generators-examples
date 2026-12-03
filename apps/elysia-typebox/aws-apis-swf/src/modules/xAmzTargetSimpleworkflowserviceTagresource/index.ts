import { Elysia, t } from 'elysia'
import {
  ArnSchema,
  LimitExceededFaultSchema,
  OperationNotPermittedFaultSchema,
  ResourceTagSchema,
  ResourceTagKeySchema,
  ResourceTagListSchema,
  ResourceTagValueSchema,
  TagResourceInputSchema,
  TooManyTagsFaultSchema,
  UnknownResourceFaultSchema,
} from '../../components/schemas'
import { XAmzTargetSimpleworkflowserviceTagresourceModel } from './model'

export const xAmzTargetSimpleworkflowserviceTagresource = new Elysia()
  .model({
    Arn: ArnSchema,
    LimitExceededFault: LimitExceededFaultSchema,
    OperationNotPermittedFault: OperationNotPermittedFaultSchema,
    ResourceTag: ResourceTagSchema,
    ResourceTagKey: ResourceTagKeySchema,
    ResourceTagList: ResourceTagListSchema,
    ResourceTagValue: ResourceTagValueSchema,
    TagResourceInput: TagResourceInputSchema,
    TooManyTagsFault: TooManyTagsFaultSchema,
    UnknownResourceFault: UnknownResourceFaultSchema,
  })
  .post('/#X-Amz-Target=SimpleWorkflowService.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSimpleworkflowserviceTagresourceModel.TagResourceHeaders,
    body: 'TagResourceInput',
    response: {
      200: t.Void(),
      480: 'UnknownResourceFault',
      481: 'TooManyTagsFault',
      482: 'LimitExceededFault',
      483: 'OperationNotPermittedFault',
    },
    detail: {
      tags: [],
      description:
        '<p>Add a tag to a Amazon SWF domain.</p> <note> <p>Amazon SWF supports a maximum of 50 tags per resource.</p> </note>',
      operationId: 'TagResource',
    },
  })
