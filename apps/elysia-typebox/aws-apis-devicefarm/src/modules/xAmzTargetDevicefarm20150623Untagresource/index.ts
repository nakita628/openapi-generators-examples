import { Elysia } from 'elysia'
import {
  ArgumentExceptionSchema,
  DeviceFarmArnSchema,
  NotFoundExceptionSchema,
  TagKeySchema,
  TagKeyListSchema,
  TagOperationExceptionSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623UntagresourceModel } from './model'

export const xAmzTargetDevicefarm20150623Untagresource = new Elysia()
  .model({
    ArgumentException: ArgumentExceptionSchema,
    DeviceFarmArn: DeviceFarmArnSchema,
    NotFoundException: NotFoundExceptionSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    TagOperationException: TagOperationExceptionSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623UntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: {
      200: 'UntagResourceResponse',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'TagOperationException',
    },
    detail: {
      tags: [],
      description: 'Deletes the specified tags from a resource.',
      operationId: 'UntagResource',
    },
  })
