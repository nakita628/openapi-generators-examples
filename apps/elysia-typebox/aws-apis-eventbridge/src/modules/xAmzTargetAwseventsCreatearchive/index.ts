import { Elysia } from 'elysia'
import {
  ArchiveArnSchema,
  ArchiveDescriptionSchema,
  ArchiveNameSchema,
  ArchiveStateSchema,
  ArchiveStateReasonSchema,
  ArnSchema,
  ConcurrentModificationExceptionSchema,
  CreateArchiveRequestSchema,
  CreateArchiveResponseSchema,
  EventPatternSchema,
  InternalExceptionSchema,
  InvalidEventPatternExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RetentionDaysSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsCreatearchiveModel } from './model'

export const xAmzTargetAwseventsCreatearchive = new Elysia()
  .model({
    ArchiveArn: ArchiveArnSchema,
    ArchiveDescription: ArchiveDescriptionSchema,
    ArchiveName: ArchiveNameSchema,
    ArchiveState: ArchiveStateSchema,
    ArchiveStateReason: ArchiveStateReasonSchema,
    Arn: ArnSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    CreateArchiveRequest: CreateArchiveRequestSchema,
    CreateArchiveResponse: CreateArchiveResponseSchema,
    EventPattern: EventPatternSchema,
    InternalException: InternalExceptionSchema,
    InvalidEventPatternException: InvalidEventPatternExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RetentionDays: RetentionDaysSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.CreateArchive', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsCreatearchiveModel.CreateArchiveHeaders,
    body: 'CreateArchiveRequest',
    response: {
      200: 'CreateArchiveResponse',
      480: 'ConcurrentModificationException',
      481: 'ResourceAlreadyExistsException',
      482: 'ResourceNotFoundException',
      483: 'InternalException',
      484: 'LimitExceededException',
      485: 'InvalidEventPatternException',
    },
    detail: {
      tags: [],
      description:
        'Creates an archive of events with the specified settings. When you create an archive, incoming events might not immediately start being sent to the archive. Allow a short period of time for changes to take effect. If you do not specify a pattern to filter events sent to the archive, all events are sent to the archive except replayed events. Replayed events are not sent to an archive.',
      operationId: 'CreateArchive',
    },
  })
