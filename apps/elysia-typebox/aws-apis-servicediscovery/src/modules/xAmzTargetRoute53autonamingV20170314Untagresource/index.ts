import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  InvalidInputSchema,
  ResourceNotFoundExceptionSchema,
  TagKeySchema,
  TagKeyListSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53autonamingV20170314UntagresourceModel } from './model'

export const xAmzTargetRoute53autonamingV20170314Untagresource = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    InvalidInput: InvalidInputSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .post('/#X-Amz-Target=Route53AutoNaming_v20170314.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53autonamingV20170314UntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: {
      200: 'UntagResourceResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidInput',
    },
    detail: {
      tags: [],
      description: 'Removes one or more tags from the specified resource.',
      operationId: 'UntagResource',
    },
  })
