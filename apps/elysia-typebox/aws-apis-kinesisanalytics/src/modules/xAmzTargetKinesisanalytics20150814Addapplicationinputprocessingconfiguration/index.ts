import { Elysia } from 'elysia'
import {
  AddApplicationInputProcessingConfigurationRequestSchema,
  AddApplicationInputProcessingConfigurationResponseSchema,
  ApplicationNameSchema,
  ApplicationVersionIdSchema,
  ConcurrentModificationExceptionSchema,
  IdSchema,
  InputLambdaProcessorSchema,
  InputProcessingConfigurationSchema,
  InvalidArgumentExceptionSchema,
  ResourceARNSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RoleARNSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetKinesisanalytics20150814AddapplicationinputprocessingconfigurationModel } from './model'

export const xAmzTargetKinesisanalytics20150814Addapplicationinputprocessingconfiguration =
  new Elysia()
    .model({
      AddApplicationInputProcessingConfigurationRequest:
        AddApplicationInputProcessingConfigurationRequestSchema,
      AddApplicationInputProcessingConfigurationResponse:
        AddApplicationInputProcessingConfigurationResponseSchema,
      ApplicationName: ApplicationNameSchema,
      ApplicationVersionId: ApplicationVersionIdSchema,
      ConcurrentModificationException: ConcurrentModificationExceptionSchema,
      Id: IdSchema,
      InputLambdaProcessor: InputLambdaProcessorSchema,
      InputProcessingConfiguration: InputProcessingConfigurationSchema,
      InvalidArgumentException: InvalidArgumentExceptionSchema,
      ResourceARN: ResourceARNSchema,
      ResourceInUseException: ResourceInUseExceptionSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
      RoleARN: RoleARNSchema,
      UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInputProcessingConfiguration',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetKinesisanalytics20150814AddapplicationinputprocessingconfigurationModel.AddApplicationInputProcessingConfigurationHeaders,
        body: 'AddApplicationInputProcessingConfigurationRequest',
        response: {
          200: 'AddApplicationInputProcessingConfigurationResponse',
          480: 'ResourceNotFoundException',
          481: 'ResourceInUseException',
          482: 'InvalidArgumentException',
          483: 'ConcurrentModificationException',
          484: 'UnsupportedOperationException',
        },
        detail: {
          tags: [],
          description:
            '<note> <p>This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see <a href="/kinesisanalytics/latest/apiv2/Welcome.html">Amazon Kinesis Data Analytics API V2 Documentation</a>.</p> </note> <p>Adds an <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputProcessingConfiguration.html">InputProcessingConfiguration</a> to an application. An input processor preprocesses records on the input stream before the application\'s SQL code executes. Currently, the only input processor available is <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a>.</p>',
          operationId: 'AddApplicationInputProcessingConfiguration',
        },
      },
    )
