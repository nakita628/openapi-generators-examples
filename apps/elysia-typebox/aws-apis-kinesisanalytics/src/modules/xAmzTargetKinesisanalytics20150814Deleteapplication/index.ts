import { Elysia } from 'elysia'
import {
  ApplicationNameSchema,
  ConcurrentModificationExceptionSchema,
  DeleteApplicationRequestSchema,
  DeleteApplicationResponseSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TimestampSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetKinesisanalytics20150814DeleteapplicationModel } from './model'

export const xAmzTargetKinesisanalytics20150814Deleteapplication = new Elysia()
  .model({
    ApplicationName: ApplicationNameSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteApplicationRequest: DeleteApplicationRequestSchema,
    DeleteApplicationResponse: DeleteApplicationResponseSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Timestamp: TimestampSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post('/#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplication', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetKinesisanalytics20150814DeleteapplicationModel.DeleteApplicationHeaders,
    body: 'DeleteApplicationRequest',
    response: {
      200: 'DeleteApplicationResponse',
      480: 'ConcurrentModificationException',
      481: 'ResourceNotFoundException',
      482: 'ResourceInUseException',
      483: 'UnsupportedOperationException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see <a href="/kinesisanalytics/latest/apiv2/Welcome.html">Amazon Kinesis Data Analytics API V2 Documentation</a>.</p> </note> <p>Deletes the specified application. Amazon Kinesis Analytics halts application execution and deletes the application, including any application artifacts (such as in-application streams, reference table, and application code).</p> <p>This operation requires permissions to perform the <code>kinesisanalytics:DeleteApplication</code> action.</p>',
      operationId: 'DeleteApplication',
    },
  })
