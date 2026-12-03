import { Elysia } from 'elysia'
import {
  ArgumentExceptionSchema,
  DeviceFarmArnSchema,
  NotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagOperationExceptionSchema,
  TagPolicyExceptionSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TagValueSchema,
  TooManyTagsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623TagresourceModel } from './model'

export const xAmzTargetDevicefarm20150623Tagresource = new Elysia()
  .model({
    ArgumentException: ArgumentExceptionSchema,
    DeviceFarmArn: DeviceFarmArnSchema,
    NotFoundException: NotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagOperationException: TagOperationExceptionSchema,
    TagPolicyException: TagPolicyExceptionSchema,
    TagResourceRequest: TagResourceRequestSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
    TooManyTagsException: TooManyTagsExceptionSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623TagresourceModel.TagResourceHeaders,
    body: 'TagResourceRequest',
    response: {
      200: 'TagResourceResponse',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'TagOperationException',
      483: 'TooManyTagsException',
      484: 'TagPolicyException',
    },
    detail: {
      tags: [],
      description:
        'Associates the specified tags to a resource with the specified <code>resourceArn</code>. If existing tags on a resource are not specified in the request parameters, they are not changed. When a resource is deleted, the tags associated with that resource are also deleted.',
      operationId: 'TagResource',
    },
  })
