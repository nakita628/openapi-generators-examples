import { Elysia } from 'elysia'
import {
  ApplicationNameSchema,
  ApplicationVersionIdSchema,
  ConcurrentModificationExceptionSchema,
  DeleteApplicationOutputRequestSchema,
  DeleteApplicationOutputResponseSchema,
  IdSchema,
  InvalidArgumentExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetKinesisanalytics20150814DeleteapplicationoutputModel } from './model'

export const xAmzTargetKinesisanalytics20150814Deleteapplicationoutput = new Elysia()
  .model({
    ApplicationName: ApplicationNameSchema,
    ApplicationVersionId: ApplicationVersionIdSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteApplicationOutputRequest: DeleteApplicationOutputRequestSchema,
    DeleteApplicationOutputResponse: DeleteApplicationOutputResponseSchema,
    Id: IdSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationOutput',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetKinesisanalytics20150814DeleteapplicationoutputModel.DeleteApplicationOutputHeaders,
      body: 'DeleteApplicationOutputRequest',
      response: {
        200: 'DeleteApplicationOutputResponse',
        480: 'ResourceNotFoundException',
        481: 'ResourceInUseException',
        482: 'InvalidArgumentException',
        483: 'ConcurrentModificationException',
        484: 'UnsupportedOperationException',
      },
      detail: {
        tags: [],
        description:
          '<note> <p>This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see <a href="/kinesisanalytics/latest/apiv2/Welcome.html">Amazon Kinesis Data Analytics API V2 Documentation</a>.</p> </note> <p>Deletes output destination configuration from your application configuration. Amazon Kinesis Analytics will no longer write data from the corresponding in-application stream to the external output destination.</p> <p>This operation requires permissions to perform the <code>kinesisanalytics:DeleteApplicationOutput</code> action.</p>',
        operationId: 'DeleteApplicationOutput',
      },
    },
  )
