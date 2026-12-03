import { Elysia } from 'elysia'
import {
  ApplicationNameSchema,
  IdSchema,
  InputConfigurationSchema,
  InputConfigurationsSchema,
  InputStartingPositionSchema,
  InputStartingPositionConfigurationSchema,
  InvalidApplicationConfigurationExceptionSchema,
  InvalidArgumentExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StartApplicationRequestSchema,
  StartApplicationResponseSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetKinesisanalytics20150814StartapplicationModel } from './model'

export const xAmzTargetKinesisanalytics20150814Startapplication = new Elysia()
  .model({
    ApplicationName: ApplicationNameSchema,
    Id: IdSchema,
    InputConfiguration: InputConfigurationSchema,
    InputConfigurations: InputConfigurationsSchema,
    InputStartingPosition: InputStartingPositionSchema,
    InputStartingPositionConfiguration: InputStartingPositionConfigurationSchema,
    InvalidApplicationConfigurationException: InvalidApplicationConfigurationExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StartApplicationRequest: StartApplicationRequestSchema,
    StartApplicationResponse: StartApplicationResponseSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post('/#X-Amz-Target=KinesisAnalytics_20150814.StartApplication', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetKinesisanalytics20150814StartapplicationModel.StartApplicationHeaders,
    body: 'StartApplicationRequest',
    response: {
      200: 'StartApplicationResponse',
      480: 'ResourceNotFoundException',
      481: 'ResourceInUseException',
      482: 'InvalidArgumentException',
      483: 'InvalidApplicationConfigurationException',
      484: 'UnsupportedOperationException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see <a href="/kinesisanalytics/latest/apiv2/Welcome.html">Amazon Kinesis Data Analytics API V2 Documentation</a>.</p> </note> <p>Starts the specified Amazon Kinesis Analytics application. After creating an application, you must exclusively call this operation to start your application.</p> <p>After the application starts, it begins consuming the input data, processes it, and writes the output to the configured destination.</p> <p> The application status must be <code>READY</code> for you to start an application. You can get the application status in the console or using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation.</p> <p>After you start the application, you can stop the application from processing the input by calling the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_StopApplication.html">StopApplication</a> operation.</p> <p>This operation requires permissions to perform the <code>kinesisanalytics:StartApplication</code> action.</p>',
      operationId: 'StartApplication',
    },
  })
