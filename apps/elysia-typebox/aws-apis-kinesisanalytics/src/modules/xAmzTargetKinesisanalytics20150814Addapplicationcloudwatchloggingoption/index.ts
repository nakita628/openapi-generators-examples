import { Elysia } from 'elysia'
import {
  AddApplicationCloudWatchLoggingOptionRequestSchema,
  AddApplicationCloudWatchLoggingOptionResponseSchema,
  ApplicationNameSchema,
  ApplicationVersionIdSchema,
  CloudWatchLoggingOptionSchema,
  ConcurrentModificationExceptionSchema,
  InvalidArgumentExceptionSchema,
  LogStreamARNSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RoleARNSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetKinesisanalytics20150814AddapplicationcloudwatchloggingoptionModel } from './model'

export const xAmzTargetKinesisanalytics20150814Addapplicationcloudwatchloggingoption = new Elysia()
  .model({
    AddApplicationCloudWatchLoggingOptionRequest:
      AddApplicationCloudWatchLoggingOptionRequestSchema,
    AddApplicationCloudWatchLoggingOptionResponse:
      AddApplicationCloudWatchLoggingOptionResponseSchema,
    ApplicationName: ApplicationNameSchema,
    ApplicationVersionId: ApplicationVersionIdSchema,
    CloudWatchLoggingOption: CloudWatchLoggingOptionSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    LogStreamARN: LogStreamARNSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleARN: RoleARNSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationCloudWatchLoggingOption',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetKinesisanalytics20150814AddapplicationcloudwatchloggingoptionModel.AddApplicationCloudWatchLoggingOptionHeaders,
      body: 'AddApplicationCloudWatchLoggingOptionRequest',
      response: {
        200: 'AddApplicationCloudWatchLoggingOptionResponse',
        480: 'ResourceNotFoundException',
        481: 'ResourceInUseException',
        482: 'InvalidArgumentException',
        483: 'ConcurrentModificationException',
        484: 'UnsupportedOperationException',
      },
      detail: {
        tags: [],
        description:
          '<note> <p>This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see <a href="/kinesisanalytics/latest/apiv2/Welcome.html">Amazon Kinesis Data Analytics API V2 Documentation</a>.</p> </note> <p>Adds a CloudWatch log stream to monitor application configuration errors. For more information about using CloudWatch log streams with Amazon Kinesis Analytics applications, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/cloudwatch-logs.html">Working with Amazon CloudWatch Logs</a>.</p>',
        operationId: 'AddApplicationCloudWatchLoggingOption',
      },
    },
  )
