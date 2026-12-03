import { Elysia } from 'elysia'
import {
  AcceleratorNotFoundExceptionSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  ResourceArnSchema,
  TagKeySchema,
  TagKeysSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706UntagresourceModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Untagresource = new Elysia()
  .model({
    AcceleratorNotFoundException: AcceleratorNotFoundExceptionSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    ResourceArn: ResourceArnSchema,
    TagKey: TagKeySchema,
    TagKeys: TagKeysSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .post('/#X-Amz-Target=GlobalAccelerator_V20180706.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGlobalacceleratorV20180706UntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: {
      200: 'UntagResourceResponse',
      480: 'AcceleratorNotFoundException',
      481: 'InternalServiceErrorException',
      482: 'InvalidArgumentException',
    },
    detail: {
      tags: [],
      description:
        '<p>Remove tags from a Global Accelerator resource. When you specify a tag key, the action removes both that key and its associated value. The operation succeeds even if you attempt to remove tags from an accelerator that was already removed.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/tagging-in-global-accelerator.html">Tagging in Global Accelerator</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
      operationId: 'UntagResource',
    },
  })
