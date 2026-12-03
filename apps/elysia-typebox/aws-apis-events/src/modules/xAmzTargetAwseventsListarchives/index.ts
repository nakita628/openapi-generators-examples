import { Elysia } from 'elysia'
import {
  ArchiveSchema,
  ArchiveNameSchema,
  ArchiveResponseListSchema,
  ArchiveStateSchema,
  ArchiveStateReasonSchema,
  ArnSchema,
  InternalExceptionSchema,
  LimitMax100Schema,
  ListArchivesRequestSchema,
  ListArchivesResponseSchema,
  LongSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  RetentionDaysSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsListarchivesModel } from './model'

export const xAmzTargetAwseventsListarchives = new Elysia()
  .model({
    Archive: ArchiveSchema,
    ArchiveName: ArchiveNameSchema,
    ArchiveResponseList: ArchiveResponseListSchema,
    ArchiveState: ArchiveStateSchema,
    ArchiveStateReason: ArchiveStateReasonSchema,
    Arn: ArnSchema,
    InternalException: InternalExceptionSchema,
    LimitMax100: LimitMax100Schema,
    ListArchivesRequest: ListArchivesRequestSchema,
    ListArchivesResponse: ListArchivesResponseSchema,
    Long: LongSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RetentionDays: RetentionDaysSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.ListArchives', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsListarchivesModel.ListArchivesHeaders,
    body: 'ListArchivesRequest',
    response: {
      200: 'ListArchivesResponse',
      480: 'ResourceNotFoundException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        'Lists your archives. You can either list all the archives or you can provide a prefix to match to the archive names. Filter parameters are exclusive.',
      operationId: 'ListArchives',
    },
  })
