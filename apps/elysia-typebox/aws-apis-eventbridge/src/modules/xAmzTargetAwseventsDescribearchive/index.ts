import { Elysia } from 'elysia'
import {
  ArchiveArnSchema,
  ArchiveDescriptionSchema,
  ArchiveNameSchema,
  ArchiveStateSchema,
  ArchiveStateReasonSchema,
  ArnSchema,
  DescribeArchiveRequestSchema,
  DescribeArchiveResponseSchema,
  EventPatternSchema,
  InternalExceptionSchema,
  LongSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RetentionDaysSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsDescribearchiveModel } from './model'

export const xAmzTargetAwseventsDescribearchive = new Elysia()
  .model({
    ArchiveArn: ArchiveArnSchema,
    ArchiveDescription: ArchiveDescriptionSchema,
    ArchiveName: ArchiveNameSchema,
    ArchiveState: ArchiveStateSchema,
    ArchiveStateReason: ArchiveStateReasonSchema,
    Arn: ArnSchema,
    DescribeArchiveRequest: DescribeArchiveRequestSchema,
    DescribeArchiveResponse: DescribeArchiveResponseSchema,
    EventPattern: EventPatternSchema,
    InternalException: InternalExceptionSchema,
    Long: LongSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RetentionDays: RetentionDaysSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.DescribeArchive', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsDescribearchiveModel.DescribeArchiveHeaders,
    body: 'DescribeArchiveRequest',
    response: {
      200: 'DescribeArchiveResponse',
      480: 'ResourceAlreadyExistsException',
      481: 'ResourceNotFoundException',
      482: 'InternalException',
    },
    detail: {
      tags: [],
      description: 'Retrieves details about an archive.',
      operationId: 'DescribeArchive',
    },
  })
