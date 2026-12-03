import { Elysia } from 'elysia'
import {
  ArgumentExceptionSchema,
  DeviceFarmArnSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  NotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagOperationExceptionSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623ListtagsforresourceModel } from './model'

export const xAmzTargetDevicefarm20150623Listtagsforresource = new Elysia()
  .model({
    ArgumentException: ArgumentExceptionSchema,
    DeviceFarmArn: DeviceFarmArnSchema,
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagOperationException: TagOperationExceptionSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.ListTagsForResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623ListtagsforresourceModel.ListTagsForResourceHeaders,
    body: 'ListTagsForResourceRequest',
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'TagOperationException',
    },
    detail: {
      tags: [],
      description: 'List the tags for an AWS Device Farm resource.',
      operationId: 'ListTagsForResource',
    },
  })
