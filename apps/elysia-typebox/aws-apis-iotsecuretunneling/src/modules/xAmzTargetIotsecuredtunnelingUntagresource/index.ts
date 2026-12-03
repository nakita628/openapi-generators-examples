import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  TagKeySchema,
  TagKeyListSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetIotsecuredtunnelingUntagresourceModel } from './model'

export const xAmzTargetIotsecuredtunnelingUntagresource = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .post('/#X-Amz-Target=IoTSecuredTunneling.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetIotsecuredtunnelingUntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: { 200: 'UntagResourceResponse', 480: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description: 'Removes a tag from a resource.',
      operationId: 'UntagResource',
    },
  })
