import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  InternalFailureExceptionSchema,
  LimitExceededExceptionSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  NotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  TranscribeArnSchema,
} from '../../components/schemas'
import { XAmzTargetTranscribeListtagsforresourceModel } from './model'

export const xAmzTargetTranscribeListtagsforresource = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    TranscribeArn: TranscribeArnSchema,
  })
  .post('/#X-Amz-Target=Transcribe.ListTagsForResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTranscribeListtagsforresourceModel.ListTagsForResourceHeaders,
    body: 'ListTagsForResourceRequest',
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists all tags associated with the specified transcription job, vocabulary, model, or resource.</p> <p>To learn more about using tags with Amazon Transcribe, refer to <a href="https://docs.aws.amazon.com/transcribe/latest/dg/tagging.html">Tagging resources</a>.</p>',
      operationId: 'ListTagsForResource',
    },
  })
