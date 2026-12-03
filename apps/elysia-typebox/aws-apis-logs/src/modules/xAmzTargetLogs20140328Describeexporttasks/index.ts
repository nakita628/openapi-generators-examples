import { Elysia } from 'elysia'
import {
  DescribeExportTasksRequestSchema,
  DescribeExportTasksResponseSchema,
  DescribeLimitSchema,
  ExportDestinationBucketSchema,
  ExportDestinationPrefixSchema,
  ExportTaskSchema,
  ExportTaskExecutionInfoSchema,
  ExportTaskIdSchema,
  ExportTaskNameSchema,
  ExportTaskStatusSchema,
  ExportTaskStatusCodeSchema,
  ExportTaskStatusMessageSchema,
  ExportTasksSchema,
  InvalidParameterExceptionSchema,
  LogGroupNameSchema,
  NextTokenSchema,
  ServiceUnavailableExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328DescribeexporttasksModel } from './model'

export const xAmzTargetLogs20140328Describeexporttasks = new Elysia()
  .model({
    DescribeExportTasksRequest: DescribeExportTasksRequestSchema,
    DescribeExportTasksResponse: DescribeExportTasksResponseSchema,
    DescribeLimit: DescribeLimitSchema,
    ExportDestinationBucket: ExportDestinationBucketSchema,
    ExportDestinationPrefix: ExportDestinationPrefixSchema,
    ExportTask: ExportTaskSchema,
    ExportTaskExecutionInfo: ExportTaskExecutionInfoSchema,
    ExportTaskId: ExportTaskIdSchema,
    ExportTaskName: ExportTaskNameSchema,
    ExportTaskStatus: ExportTaskStatusSchema,
    ExportTaskStatusCode: ExportTaskStatusCodeSchema,
    ExportTaskStatusMessage: ExportTaskStatusMessageSchema,
    ExportTasks: ExportTasksSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LogGroupName: LogGroupNameSchema,
    NextToken: NextTokenSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.DescribeExportTasks', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328DescribeexporttasksModel.DescribeExportTasksHeaders,
    body: 'DescribeExportTasksRequest',
    response: {
      200: 'DescribeExportTasksResponse',
      480: 'InvalidParameterException',
      481: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Lists the specified export tasks. You can list all your export tasks or filter the results based on task ID or task status.',
      operationId: 'DescribeExportTasks',
    },
  })
