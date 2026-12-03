import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DataSourceIdSchema,
  DataSourceSyncJobSchema,
  DataSourceSyncJobHistoryListSchema,
  DataSourceSyncJobMetricsSchema,
  DataSourceSyncJobStatusSchema,
  ErrorCodeSchema,
  ErrorMessageSchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  ListDataSourceSyncJobsRequestSchema,
  ListDataSourceSyncJobsResponseSchema,
  MaxResultsIntegerForListDataSourceSyncJobsRequestSchema,
  MetricValueSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  ThrottlingExceptionSchema,
  TimeRangeSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceListdatasourcesyncjobsModel } from './model'

export const xAmzTargetAwskendrafrontendserviceListdatasourcesyncjobs = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DataSourceId: DataSourceIdSchema,
    DataSourceSyncJob: DataSourceSyncJobSchema,
    DataSourceSyncJobHistoryList: DataSourceSyncJobHistoryListSchema,
    DataSourceSyncJobMetrics: DataSourceSyncJobMetricsSchema,
    DataSourceSyncJobStatus: DataSourceSyncJobStatusSchema,
    ErrorCode: ErrorCodeSchema,
    ErrorMessage: ErrorMessageSchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListDataSourceSyncJobsRequest: ListDataSourceSyncJobsRequestSchema,
    ListDataSourceSyncJobsResponse: ListDataSourceSyncJobsResponseSchema,
    MaxResultsIntegerForListDataSourceSyncJobsRequest:
      MaxResultsIntegerForListDataSourceSyncJobsRequestSchema,
    MetricValue: MetricValueSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    TimeRange: TimeRangeSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSKendraFrontendService.ListDataSourceSyncJobs',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwskendrafrontendserviceListdatasourcesyncjobsModel.ListDataSourceSyncJobsQuery,
      headers:
        XAmzTargetAwskendrafrontendserviceListdatasourcesyncjobsModel.ListDataSourceSyncJobsHeaders,
      body: 'ListDataSourceSyncJobsRequest',
      response: {
        200: 'ListDataSourceSyncJobsResponse',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'ThrottlingException',
        483: 'AccessDeniedException',
        484: 'ConflictException',
        485: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'Gets statistics about synchronizing a data source connector.',
        operationId: 'ListDataSourceSyncJobs',
      },
    },
  )
