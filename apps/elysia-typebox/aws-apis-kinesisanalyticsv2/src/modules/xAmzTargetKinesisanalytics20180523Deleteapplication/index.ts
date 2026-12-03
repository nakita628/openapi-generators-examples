import { Elysia } from 'elysia'
import {
  ApplicationNameSchema,
  ConcurrentModificationExceptionSchema,
  DeleteApplicationRequestSchema,
  DeleteApplicationResponseSchema,
  InvalidApplicationConfigurationExceptionSchema,
  InvalidArgumentExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetKinesisanalytics20180523DeleteapplicationModel } from './model'

export const xAmzTargetKinesisanalytics20180523Deleteapplication = new Elysia()
  .model({
    ApplicationName: ApplicationNameSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteApplicationRequest: DeleteApplicationRequestSchema,
    DeleteApplicationResponse: DeleteApplicationResponseSchema,
    InvalidApplicationConfigurationException: InvalidApplicationConfigurationExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplication', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetKinesisanalytics20180523DeleteapplicationModel.DeleteApplicationHeaders,
    body: 'DeleteApplicationRequest',
    response: {
      200: 'DeleteApplicationResponse',
      480: 'ConcurrentModificationException',
      481: 'ResourceNotFoundException',
      482: 'ResourceInUseException',
      483: 'InvalidArgumentException',
      484: 'InvalidRequestException',
      485: 'InvalidApplicationConfigurationException',
    },
    detail: {
      tags: [],
      description:
        'Deletes the specified application. Kinesis Data Analytics halts application execution and deletes the application.',
      operationId: 'DeleteApplication',
    },
  })
