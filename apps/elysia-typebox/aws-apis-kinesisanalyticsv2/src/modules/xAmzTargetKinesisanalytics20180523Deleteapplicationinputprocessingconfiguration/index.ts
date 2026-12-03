import { Elysia } from 'elysia'
import {
  ApplicationNameSchema,
  ApplicationVersionIdSchema,
  ConcurrentModificationExceptionSchema,
  DeleteApplicationInputProcessingConfigurationRequestSchema,
  DeleteApplicationInputProcessingConfigurationResponseSchema,
  IdSchema,
  InvalidArgumentExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceARNSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetKinesisanalytics20180523DeleteapplicationinputprocessingconfigurationModel } from './model'

export const xAmzTargetKinesisanalytics20180523Deleteapplicationinputprocessingconfiguration =
  new Elysia()
    .model({
      ApplicationName: ApplicationNameSchema,
      ApplicationVersionId: ApplicationVersionIdSchema,
      ConcurrentModificationException: ConcurrentModificationExceptionSchema,
      DeleteApplicationInputProcessingConfigurationRequest:
        DeleteApplicationInputProcessingConfigurationRequestSchema,
      DeleteApplicationInputProcessingConfigurationResponse:
        DeleteApplicationInputProcessingConfigurationResponseSchema,
      Id: IdSchema,
      InvalidArgumentException: InvalidArgumentExceptionSchema,
      InvalidRequestException: InvalidRequestExceptionSchema,
      ResourceARN: ResourceARNSchema,
      ResourceInUseException: ResourceInUseExceptionSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationInputProcessingConfiguration',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetKinesisanalytics20180523DeleteapplicationinputprocessingconfigurationModel.DeleteApplicationInputProcessingConfigurationHeaders,
        body: 'DeleteApplicationInputProcessingConfigurationRequest',
        response: {
          200: 'DeleteApplicationInputProcessingConfigurationResponse',
          480: 'ResourceNotFoundException',
          481: 'ResourceInUseException',
          482: 'InvalidArgumentException',
          483: 'ConcurrentModificationException',
          484: 'InvalidRequestException',
        },
        detail: {
          tags: [],
          description: 'Deletes an <a>InputProcessingConfiguration</a> from an input.',
          operationId: 'DeleteApplicationInputProcessingConfiguration',
        },
      },
    )
