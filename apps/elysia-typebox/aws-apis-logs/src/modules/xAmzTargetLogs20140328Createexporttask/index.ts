import { Elysia } from 'elysia'
import {
  CreateExportTaskRequestSchema,
  CreateExportTaskResponseSchema,
  ExportDestinationBucketSchema,
  ExportDestinationPrefixSchema,
  ExportTaskIdSchema,
  ExportTaskNameSchema,
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  LogGroupNameSchema,
  LogStreamNameSchema,
  OperationAbortedExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328CreateexporttaskModel } from './model'

export const xAmzTargetLogs20140328Createexporttask = new Elysia()
  .model({
    CreateExportTaskRequest: CreateExportTaskRequestSchema,
    CreateExportTaskResponse: CreateExportTaskResponseSchema,
    ExportDestinationBucket: ExportDestinationBucketSchema,
    ExportDestinationPrefix: ExportDestinationPrefixSchema,
    ExportTaskId: ExportTaskIdSchema,
    ExportTaskName: ExportTaskNameSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    LogGroupName: LogGroupNameSchema,
    LogStreamName: LogStreamNameSchema,
    OperationAbortedException: OperationAbortedExceptionSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.CreateExportTask', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328CreateexporttaskModel.CreateExportTaskHeaders,
    body: 'CreateExportTaskRequest',
    response: {
      200: 'CreateExportTaskResponse',
      480: 'InvalidParameterException',
      481: 'LimitExceededException',
      482: 'OperationAbortedException',
      483: 'ServiceUnavailableException',
      484: 'ResourceNotFoundException',
      485: 'ResourceAlreadyExistsException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates an export task so that you can efficiently export data from a log group to an Amazon S3 bucket. When you perform a <code>CreateExportTask</code> operation, you must use credentials that have permission to write to the S3 bucket that you specify as the destination.</p> <p>Exporting log data to S3 buckets that are encrypted by KMS is supported. Exporting log data to Amazon S3 buckets that have S3 Object Lock enabled with a retention period is also supported.</p> <p>Exporting to S3 buckets that are encrypted with AES-256 is supported. </p> <p>This is an asynchronous call. If all the required information is provided, this operation initiates an export task and responds with the ID of the task. After the task has started, you can use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_DescribeExportTasks.html">DescribeExportTasks</a> to get the status of the export task. Each account can only have one active (<code>RUNNING</code> or <code>PENDING</code>) export task at a time. To cancel an export task, use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_CancelExportTask.html">CancelExportTask</a>.</p> <p>You can export logs from multiple log groups or multiple time ranges to the same S3 bucket. To separate log data for each export task, specify a prefix to be used as the Amazon S3 key prefix for all exported objects.</p> <note> <p>Time-based sorting on chunks of log data inside an exported file is not guaranteed. You can sort the exported log field data by using Linux utilities.</p> </note>',
      operationId: 'CreateExportTask',
    },
  })
