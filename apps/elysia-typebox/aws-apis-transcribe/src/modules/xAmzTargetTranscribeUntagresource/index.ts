import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  ConflictExceptionSchema,
  InternalFailureExceptionSchema,
  LimitExceededExceptionSchema,
  NotFoundExceptionSchema,
  TagKeySchema,
  TagKeyListSchema,
  TranscribeArnSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetTranscribeUntagresourceModel } from './model'

export const xAmzTargetTranscribeUntagresource = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    TranscribeArn: TranscribeArnSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .post('/#X-Amz-Target=Transcribe.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTranscribeUntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: {
      200: 'UntagResourceResponse',
      480: 'LimitExceededException',
      481: 'BadRequestException',
      482: 'ConflictException',
      483: 'NotFoundException',
      484: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Removes the specified tags from the specified Amazon Transcribe resource.</p> <p>If you include <code>UntagResource</code> in your request, you must also include <code>ResourceArn</code> and <code>TagKeys</code>.</p>',
      operationId: 'UntagResource',
    },
  })
