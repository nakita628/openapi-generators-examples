import { Elysia } from 'elysia'
import {
  ApplicationNameSchema,
  ApplicationVersionIdSchema,
  ConcurrentModificationExceptionSchema,
  DeleteApplicationReferenceDataSourceRequestSchema,
  DeleteApplicationReferenceDataSourceResponseSchema,
  IdSchema,
  InvalidArgumentExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetKinesisanalytics20150814DeleteapplicationreferencedatasourceModel } from './model'

export const xAmzTargetKinesisanalytics20150814Deleteapplicationreferencedatasource = new Elysia()
  .model({
    ApplicationName: ApplicationNameSchema,
    ApplicationVersionId: ApplicationVersionIdSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteApplicationReferenceDataSourceRequest: DeleteApplicationReferenceDataSourceRequestSchema,
    DeleteApplicationReferenceDataSourceResponse:
      DeleteApplicationReferenceDataSourceResponseSchema,
    Id: IdSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationReferenceDataSource',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetKinesisanalytics20150814DeleteapplicationreferencedatasourceModel.DeleteApplicationReferenceDataSourceHeaders,
      body: 'DeleteApplicationReferenceDataSourceRequest',
      response: {
        200: 'DeleteApplicationReferenceDataSourceResponse',
        480: 'ResourceNotFoundException',
        481: 'ResourceInUseException',
        482: 'InvalidArgumentException',
        483: 'ConcurrentModificationException',
        484: 'UnsupportedOperationException',
      },
      detail: {
        tags: [],
        description:
          '<note> <p>This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see <a href="/kinesisanalytics/latest/apiv2/Welcome.html">Amazon Kinesis Data Analytics API V2 Documentation</a>.</p> </note> <p>Deletes a reference data source configuration from the specified application configuration.</p> <p>If the application is running, Amazon Kinesis Analytics immediately removes the in-application table that you created using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_AddApplicationReferenceDataSource.html">AddApplicationReferenceDataSource</a> operation. </p> <p>This operation requires permissions to perform the <code>kinesisanalytics.DeleteApplicationReferenceDataSource</code> action.</p>',
        operationId: 'DeleteApplicationReferenceDataSource',
      },
    },
  )
