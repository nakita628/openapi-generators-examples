import { Elysia } from 'elysia'
import {
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  TagKeySchema,
  TagKeyListSchema,
  TaggableResourceArnSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceUntagresourceModel } from './model'

export const xAmzTargetFmrsserviceUntagresource = new Elysia()
  .model({
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    TaggableResourceArn: TaggableResourceArnSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .post('/#X-Amz-Target=FmrsService.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFmrsserviceUntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: {
      200: 'UntagResourceResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description: 'Removes tags from an Amazon Web Services resource.',
      operationId: 'UntagResource',
    },
  })
