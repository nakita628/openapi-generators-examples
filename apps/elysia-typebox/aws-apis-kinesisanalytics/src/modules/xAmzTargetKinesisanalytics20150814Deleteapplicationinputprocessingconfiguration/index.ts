import { Elysia } from 'elysia'
import {
  ApplicationNameSchema,
  ApplicationVersionIdSchema,
  ConcurrentModificationExceptionSchema,
  DeleteApplicationInputProcessingConfigurationRequestSchema,
  DeleteApplicationInputProcessingConfigurationResponseSchema,
  IdSchema,
  InvalidArgumentExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetKinesisanalytics20150814DeleteapplicationinputprocessingconfigurationModel } from './model'

export const xAmzTargetKinesisanalytics20150814Deleteapplicationinputprocessingconfiguration =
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
      ResourceInUseException: ResourceInUseExceptionSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
      UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationInputProcessingConfiguration',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetKinesisanalytics20150814DeleteapplicationinputprocessingconfigurationModel.DeleteApplicationInputProcessingConfigurationHeaders,
        body: 'DeleteApplicationInputProcessingConfigurationRequest',
        response: {
          200: 'DeleteApplicationInputProcessingConfigurationResponse',
          480: 'ResourceNotFoundException',
          481: 'ResourceInUseException',
          482: 'InvalidArgumentException',
          483: 'ConcurrentModificationException',
          484: 'UnsupportedOperationException',
        },
        detail: {
          tags: [],
          description:
            '<note> <p>This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see <a href="/kinesisanalytics/latest/apiv2/Welcome.html">Amazon Kinesis Data Analytics API V2 Documentation</a>.</p> </note> <p>Deletes an <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputProcessingConfiguration.html">InputProcessingConfiguration</a> from an input.</p>',
          operationId: 'DeleteApplicationInputProcessingConfiguration',
        },
      },
    )
