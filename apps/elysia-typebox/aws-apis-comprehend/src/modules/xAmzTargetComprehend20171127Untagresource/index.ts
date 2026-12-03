import { Elysia } from 'elysia'
import {
  ComprehendArnSchema,
  ConcurrentModificationExceptionSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagKeySchema,
  TagKeyListSchema,
  TooManyTagKeysExceptionSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127UntagresourceModel } from './model'

export const xAmzTargetComprehend20171127Untagresource = new Elysia()
  .model({
    ComprehendArn: ComprehendArnSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    TooManyTagKeysException: TooManyTagKeysExceptionSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .post('/#X-Amz-Target=Comprehend_20171127.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetComprehend20171127UntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: {
      200: 'UntagResourceResponse',
      480: 'TooManyTagKeysException',
      481: 'InvalidRequestException',
      482: 'ConcurrentModificationException',
      483: 'ResourceNotFoundException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Removes a specific tag associated with an Amazon Comprehend resource. ',
      operationId: 'UntagResource',
    },
  })
