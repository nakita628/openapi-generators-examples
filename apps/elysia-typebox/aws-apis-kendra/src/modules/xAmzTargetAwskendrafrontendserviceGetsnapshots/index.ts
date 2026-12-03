import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  GetSnapshotsRequestSchema,
  GetSnapshotsResponseSchema,
  IndexIdSchema,
  IntegerSchema,
  InternalServerExceptionSchema,
  IntervalSchema,
  InvalidRequestExceptionSchema,
  MetricTypeSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  SnapshotsDataHeaderFieldsSchema,
  SnapshotsDataRecordSchema,
  SnapshotsDataRecordsSchema,
  StringSchema,
  TimeRangeSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceGetsnapshotsModel } from './model'

export const xAmzTargetAwskendrafrontendserviceGetsnapshots = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    GetSnapshotsRequest: GetSnapshotsRequestSchema,
    GetSnapshotsResponse: GetSnapshotsResponseSchema,
    IndexId: IndexIdSchema,
    Integer: IntegerSchema,
    InternalServerException: InternalServerExceptionSchema,
    Interval: IntervalSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    MetricType: MetricTypeSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SnapshotsDataHeaderFields: SnapshotsDataHeaderFieldsSchema,
    SnapshotsDataRecord: SnapshotsDataRecordSchema,
    SnapshotsDataRecords: SnapshotsDataRecordsSchema,
    String: StringSchema,
    TimeRange: TimeRangeSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AWSKendraFrontendService.GetSnapshots', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwskendrafrontendserviceGetsnapshotsModel.GetSnapshotsQuery,
    headers: XAmzTargetAwskendrafrontendserviceGetsnapshotsModel.GetSnapshotsHeaders,
    body: 'GetSnapshotsRequest',
    response: {
      200: 'GetSnapshotsResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves search metrics data. The data provides a snapshot of how your users interact with your search application and how effective the application is.',
      operationId: 'GetSnapshots',
    },
  })
