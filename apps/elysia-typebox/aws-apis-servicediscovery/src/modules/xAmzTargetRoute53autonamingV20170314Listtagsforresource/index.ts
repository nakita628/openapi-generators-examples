import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  InvalidInputSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53autonamingV20170314ListtagsforresourceModel } from './model'

export const xAmzTargetRoute53autonamingV20170314Listtagsforresource = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    InvalidInput: InvalidInputSchema,
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post(
    '/#X-Amz-Target=Route53AutoNaming_v20170314.ListTagsForResource',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetRoute53autonamingV20170314ListtagsforresourceModel.ListTagsForResourceHeaders,
      body: 'ListTagsForResourceRequest',
      response: {
        200: 'ListTagsForResourceResponse',
        480: 'ResourceNotFoundException',
        481: 'InvalidInput',
      },
      detail: {
        tags: [],
        description: 'Lists tags for the specified resource.',
        operationId: 'ListTagsForResource',
      },
    },
  )
