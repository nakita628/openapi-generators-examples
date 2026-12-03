import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetIotsecuredtunnelingTagresourceModel } from './model'

export const xAmzTargetIotsecuredtunnelingTagresource = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagResourceRequest: TagResourceRequestSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=IoTSecuredTunneling.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetIotsecuredtunnelingTagresourceModel.TagResourceHeaders,
    body: 'TagResourceRequest',
    response: { 200: 'TagResourceResponse', 480: 'ResourceNotFoundException' },
    detail: { tags: [], description: 'A resource tag.', operationId: 'TagResource' },
  })
