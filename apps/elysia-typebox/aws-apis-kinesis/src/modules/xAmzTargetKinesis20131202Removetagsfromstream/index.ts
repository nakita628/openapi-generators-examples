import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  InvalidArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  RemoveTagsFromStreamInputSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StreamARNSchema,
  StreamNameSchema,
  TagKeySchema,
  TagKeyListSchema,
} from '../../components/schemas'
import { XAmzTargetKinesis20131202RemovetagsfromstreamModel } from './model'

export const xAmzTargetKinesis20131202Removetagsfromstream = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    RemoveTagsFromStreamInput: RemoveTagsFromStreamInputSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StreamARN: StreamARNSchema,
    StreamName: StreamNameSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
  })
  .post('/#X-Amz-Target=Kinesis_20131202.RemoveTagsFromStream', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetKinesis20131202RemovetagsfromstreamModel.RemoveTagsFromStreamHeaders,
    body: 'RemoveTagsFromStreamInput',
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
        '<p>Removes tags from the specified Kinesis data stream. Removed tags are deleted and cannot be recovered after this operation successfully completes.</p> <note> <p>When invoking this API, it is recommended you use the <code>StreamARN</code> input parameter rather than the <code>StreamName</code> input parameter.</p> </note> <p>If you specify a tag that does not exist, it is ignored.</p> <p> <a>RemoveTagsFromStream</a> has a limit of five transactions per second per account.</p>',
      operationId: 'RemoveTagsFromStream',
    },
  })
