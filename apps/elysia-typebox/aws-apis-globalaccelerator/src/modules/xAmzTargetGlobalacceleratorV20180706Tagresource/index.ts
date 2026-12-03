import { Elysia } from 'elysia'
import {
  AcceleratorNotFoundExceptionSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  ResourceArnSchema,
  TagSchema,
  TagKeySchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TagValueSchema,
  TagsSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706TagresourceModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Tagresource = new Elysia()
  .model({
    AcceleratorNotFoundException: AcceleratorNotFoundExceptionSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    ResourceArn: ResourceArnSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagResourceRequest: TagResourceRequestSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
  })
  .post('/#X-Amz-Target=GlobalAccelerator_V20180706.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGlobalacceleratorV20180706TagresourceModel.TagResourceHeaders,
    body: 'TagResourceRequest',
    response: {
      200: 'TagResourceResponse',
      480: 'AcceleratorNotFoundException',
      481: 'InternalServiceErrorException',
      482: 'InvalidArgumentException',
    },
    detail: {
      tags: [],
      description:
        '<p>Add tags to an accelerator resource. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/tagging-in-global-accelerator.html">Tagging in Global Accelerator</a> in the <i>Global Accelerator Developer Guide</i>. </p>',
      operationId: 'TagResource',
    },
  })
