import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  InvalidInputSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TagValueSchema,
  TooManyTagsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53autonamingV20170314TagresourceModel } from './model'

export const xAmzTargetRoute53autonamingV20170314Tagresource = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    InvalidInput: InvalidInputSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagResourceRequest: TagResourceRequestSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
    TooManyTagsException: TooManyTagsExceptionSchema,
  })
  .post('/#X-Amz-Target=Route53AutoNaming_v20170314.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53autonamingV20170314TagresourceModel.TagResourceHeaders,
    body: 'TagResourceRequest',
    response: {
      200: 'TagResourceResponse',
      480: 'ResourceNotFoundException',
      481: 'TooManyTagsException',
      482: 'InvalidInput',
    },
    detail: {
      tags: [],
      description: 'Adds one or more tags to the specified resource.',
      operationId: 'TagResource',
    },
  })
