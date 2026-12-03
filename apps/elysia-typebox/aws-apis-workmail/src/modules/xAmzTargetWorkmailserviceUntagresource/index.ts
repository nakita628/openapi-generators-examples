import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  TagKeySchema,
  TagKeyListSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceUntagresourceModel } from './model'

export const xAmzTargetWorkmailserviceUntagresource = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceUntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: { 200: 'UntagResourceResponse', 480: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description: 'Untags the specified tags from the specified WorkMail organization resource.',
      operationId: 'UntagResource',
    },
  })
