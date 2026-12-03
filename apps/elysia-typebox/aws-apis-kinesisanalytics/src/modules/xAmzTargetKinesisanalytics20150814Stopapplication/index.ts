import { Elysia } from 'elysia'
import {
  ApplicationNameSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StopApplicationRequestSchema,
  StopApplicationResponseSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetKinesisanalytics20150814StopapplicationModel } from './model'

export const xAmzTargetKinesisanalytics20150814Stopapplication = new Elysia()
  .model({
    ApplicationName: ApplicationNameSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StopApplicationRequest: StopApplicationRequestSchema,
    StopApplicationResponse: StopApplicationResponseSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post('/#X-Amz-Target=KinesisAnalytics_20150814.StopApplication', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetKinesisanalytics20150814StopapplicationModel.StopApplicationHeaders,
    body: 'StopApplicationRequest',
    response: {
      200: 'StopApplicationResponse',
      480: 'ResourceNotFoundException',
      481: 'ResourceInUseException',
      482: 'UnsupportedOperationException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see <a href="/kinesisanalytics/latest/apiv2/Welcome.html">Amazon Kinesis Data Analytics API V2 Documentation</a>.</p> </note> <p>Stops the application from processing input data. You can stop an application only if it is in the running state. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to find the application state. After the application is stopped, Amazon Kinesis Analytics stops reading data from the input, the application stops processing data, and there is no output written to the destination. </p> <p>This operation requires permissions to perform the <code>kinesisanalytics:StopApplication</code> action.</p>',
      operationId: 'StopApplication',
    },
  })
