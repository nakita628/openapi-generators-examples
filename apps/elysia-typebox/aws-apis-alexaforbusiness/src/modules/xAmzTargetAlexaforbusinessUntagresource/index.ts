import { Elysia } from 'elysia'
import {
  ArnSchema,
  NotFoundExceptionSchema,
  TagKeySchema,
  TagKeyListSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessUntagresourceModel } from './model'

export const xAmzTargetAlexaforbusinessUntagresource = new Elysia()
  .model({
    Arn: ArnSchema,
    NotFoundException: NotFoundExceptionSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessUntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: { 200: 'UntagResourceResponse', 480: 'NotFoundException' },
    detail: {
      tags: [],
      description: 'Removes metadata tags from a specified resource.',
      operationId: 'UntagResource',
    },
  })
