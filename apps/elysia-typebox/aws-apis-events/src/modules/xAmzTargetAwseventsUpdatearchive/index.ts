import { Elysia } from 'elysia'
import {
  ArchiveArnSchema,
  ArchiveDescriptionSchema,
  ArchiveNameSchema,
  ArchiveStateSchema,
  ArchiveStateReasonSchema,
  ConcurrentModificationExceptionSchema,
  EventPatternSchema,
  InternalExceptionSchema,
  InvalidEventPatternExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RetentionDaysSchema,
  TimestampSchema,
  UpdateArchiveRequestSchema,
  UpdateArchiveResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsUpdatearchiveModel } from './model'

export const xAmzTargetAwseventsUpdatearchive = new Elysia()
  .model({
    ArchiveArn: ArchiveArnSchema,
    ArchiveDescription: ArchiveDescriptionSchema,
    ArchiveName: ArchiveNameSchema,
    ArchiveState: ArchiveStateSchema,
    ArchiveStateReason: ArchiveStateReasonSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    EventPattern: EventPatternSchema,
    InternalException: InternalExceptionSchema,
    InvalidEventPatternException: InvalidEventPatternExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RetentionDays: RetentionDaysSchema,
    Timestamp: TimestampSchema,
    UpdateArchiveRequest: UpdateArchiveRequestSchema,
    UpdateArchiveResponse: UpdateArchiveResponseSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.UpdateArchive', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsUpdatearchiveModel.UpdateArchiveHeaders,
    body: 'UpdateArchiveRequest',
    response: {
      200: 'UpdateArchiveResponse',
      480: 'ConcurrentModificationException',
      481: 'ResourceNotFoundException',
      482: 'InternalException',
      483: 'LimitExceededException',
      484: 'InvalidEventPatternException',
    },
    detail: {
      tags: [],
      description: 'Updates the specified archive.',
      operationId: 'UpdateArchive',
    },
  })
