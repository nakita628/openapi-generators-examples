import { Elysia } from 'elysia'
import {
  ApplicationNameSchema,
  ApplicationVersionIdSchema,
  ConcurrentModificationExceptionSchema,
  DeleteApplicationReferenceDataSourceRequestSchema,
  DeleteApplicationReferenceDataSourceResponseSchema,
  IdSchema,
  InvalidArgumentExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceARNSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetKinesisanalytics20180523DeleteapplicationreferencedatasourceModel } from './model'

export const xAmzTargetKinesisanalytics20180523Deleteapplicationreferencedatasource = new Elysia()
  .model({
    ApplicationName: ApplicationNameSchema,
    ApplicationVersionId: ApplicationVersionIdSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteApplicationReferenceDataSourceRequest: DeleteApplicationReferenceDataSourceRequestSchema,
    DeleteApplicationReferenceDataSourceResponse:
      DeleteApplicationReferenceDataSourceResponseSchema,
    Id: IdSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceARN: ResourceARNSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationReferenceDataSource',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetKinesisanalytics20180523DeleteapplicationreferencedatasourceModel.DeleteApplicationReferenceDataSourceHeaders,
      body: 'DeleteApplicationReferenceDataSourceRequest',
      response: {
        200: 'DeleteApplicationReferenceDataSourceResponse',
        480: 'ResourceNotFoundException',
        481: 'ResourceInUseException',
        482: 'InvalidArgumentException',
        483: 'ConcurrentModificationException',
        484: 'InvalidRequestException',
      },
      detail: {
        tags: [],
        description:
          "<p>Deletes a reference data source configuration from the specified SQL-based Kinesis Data Analytics application's configuration.</p> <p>If the application is running, Kinesis Data Analytics immediately removes the in-application table that you created using the <a>AddApplicationReferenceDataSource</a> operation. </p>",
        operationId: 'DeleteApplicationReferenceDataSource',
      },
    },
  )
