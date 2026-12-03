import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  ConflictExceptionSchema,
  InternalFailureExceptionSchema,
  LimitExceededExceptionSchema,
  NotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TagValueSchema,
  TranscribeArnSchema,
} from '../../components/schemas'
import { XAmzTargetTranscribeTagresourceModel } from './model'

export const xAmzTargetTranscribeTagresource = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagResourceRequest: TagResourceRequestSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
    TranscribeArn: TranscribeArnSchema,
  })
  .post('/#X-Amz-Target=Transcribe.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTranscribeTagresourceModel.TagResourceHeaders,
    body: 'TagResourceRequest',
    response: {
      200: 'TagResourceResponse',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'NotFoundException',
      483: 'LimitExceededException',
      484: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Adds one or more custom tags, each in the form of a key:value pair, to the specified resource.</p> <p>To learn more about using tags with Amazon Transcribe, refer to <a href="https://docs.aws.amazon.com/transcribe/latest/dg/tagging.html">Tagging resources</a>.</p>',
      operationId: 'TagResource',
    },
  })
