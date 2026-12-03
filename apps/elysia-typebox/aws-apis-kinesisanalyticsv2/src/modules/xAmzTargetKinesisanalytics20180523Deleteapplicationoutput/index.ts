import { Elysia } from 'elysia'
import {
  ApplicationNameSchema,
  ApplicationVersionIdSchema,
  ConcurrentModificationExceptionSchema,
  DeleteApplicationOutputRequestSchema,
  DeleteApplicationOutputResponseSchema,
  IdSchema,
  InvalidArgumentExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceARNSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetKinesisanalytics20180523DeleteapplicationoutputModel } from './model'

export const xAmzTargetKinesisanalytics20180523Deleteapplicationoutput = new Elysia()
  .model({
    ApplicationName: ApplicationNameSchema,
    ApplicationVersionId: ApplicationVersionIdSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteApplicationOutputRequest: DeleteApplicationOutputRequestSchema,
    DeleteApplicationOutputResponse: DeleteApplicationOutputResponseSchema,
    Id: IdSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceARN: ResourceARNSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationOutput',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetKinesisanalytics20180523DeleteapplicationoutputModel.DeleteApplicationOutputHeaders,
      body: 'DeleteApplicationOutputRequest',
      response: {
        200: 'DeleteApplicationOutputResponse',
        480: 'ResourceNotFoundException',
        481: 'ResourceInUseException',
        482: 'InvalidArgumentException',
        483: 'ConcurrentModificationException',
        484: 'InvalidRequestException',
      },
      detail: {
        tags: [],
        description:
          "Deletes the output destination configuration from your SQL-based Kinesis Data Analytics application's configuration. Kinesis Data Analytics will no longer write data from the corresponding in-application stream to the external output destination.",
        operationId: 'DeleteApplicationOutput',
      },
    },
  )
