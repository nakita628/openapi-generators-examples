import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AddTagsToStreamInputSchema,
  InvalidArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StreamARNSchema,
  StreamNameSchema,
  TagMapSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetKinesis20131202AddtagstostreamModel } from './model'

export const xAmzTargetKinesis20131202Addtagstostream = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AddTagsToStreamInput: AddTagsToStreamInputSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StreamARN: StreamARNSchema,
    StreamName: StreamNameSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=Kinesis_20131202.AddTagsToStream', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetKinesis20131202AddtagstostreamModel.AddTagsToStreamHeaders,
    body: 'AddTagsToStreamInput',
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'ResourceInUseException',
      482: 'InvalidArgumentException',
      483: 'LimitExceededException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Adds or updates tags for the specified Kinesis data stream. You can assign up to 50 tags to a data stream.</p> <note> <p>When invoking this API, it is recommended you use the <code>StreamARN</code> input parameter rather than the <code>StreamName</code> input parameter.</p> </note> <p>If tags have already been assigned to the stream, <code>AddTagsToStream</code> overwrites any existing tags that correspond to the specified tag keys.</p> <p> <a>AddTagsToStream</a> has a limit of five transactions per second per account.</p>',
      operationId: 'AddTagsToStream',
    },
  })
