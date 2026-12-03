import { Elysia } from 'elysia'
import {
  ApplicationNameSchema,
  ApplicationVersionIdSchema,
  ConcurrentModificationExceptionSchema,
  DeleteApplicationCloudWatchLoggingOptionRequestSchema,
  DeleteApplicationCloudWatchLoggingOptionResponseSchema,
  IdSchema,
  InvalidArgumentExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetKinesisanalytics20150814DeleteapplicationcloudwatchloggingoptionModel } from './model'

export const xAmzTargetKinesisanalytics20150814Deleteapplicationcloudwatchloggingoption =
  new Elysia()
    .model({
      ApplicationName: ApplicationNameSchema,
      ApplicationVersionId: ApplicationVersionIdSchema,
      ConcurrentModificationException: ConcurrentModificationExceptionSchema,
      DeleteApplicationCloudWatchLoggingOptionRequest:
        DeleteApplicationCloudWatchLoggingOptionRequestSchema,
      DeleteApplicationCloudWatchLoggingOptionResponse:
        DeleteApplicationCloudWatchLoggingOptionResponseSchema,
      Id: IdSchema,
      InvalidArgumentException: InvalidArgumentExceptionSchema,
      ResourceInUseException: ResourceInUseExceptionSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
      UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationCloudWatchLoggingOption',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetKinesisanalytics20150814DeleteapplicationcloudwatchloggingoptionModel.DeleteApplicationCloudWatchLoggingOptionHeaders,
        body: 'DeleteApplicationCloudWatchLoggingOptionRequest',
        response: {
          200: 'DeleteApplicationCloudWatchLoggingOptionResponse',
          480: 'ResourceNotFoundException',
          481: 'ResourceInUseException',
          482: 'InvalidArgumentException',
          483: 'ConcurrentModificationException',
          484: 'UnsupportedOperationException',
        },
        detail: {
          tags: [],
          description:
            '<note> <p>This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see <a href="/kinesisanalytics/latest/apiv2/Welcome.html">Amazon Kinesis Data Analytics API V2 Documentation</a>.</p> </note> <p>Deletes a CloudWatch log stream from an application. For more information about using CloudWatch log streams with Amazon Kinesis Analytics applications, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/cloudwatch-logs.html">Working with Amazon CloudWatch Logs</a>.</p>',
          operationId: 'DeleteApplicationCloudWatchLoggingOption',
        },
      },
    )
