import { Elysia } from 'elysia'
import {
  AddApplicationInputProcessingConfigurationRequestSchema,
  AddApplicationInputProcessingConfigurationResponseSchema,
  ApplicationNameSchema,
  ApplicationVersionIdSchema,
  ConcurrentModificationExceptionSchema,
  IdSchema,
  InputLambdaProcessorSchema,
  InputLambdaProcessorDescriptionSchema,
  InputProcessingConfigurationSchema,
  InputProcessingConfigurationDescriptionSchema,
  InvalidArgumentExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceARNSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RoleARNSchema,
} from '../../components/schemas'
import { XAmzTargetKinesisanalytics20180523AddapplicationinputprocessingconfigurationModel } from './model'

export const xAmzTargetKinesisanalytics20180523Addapplicationinputprocessingconfiguration =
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
      InputLambdaProcessorDescription: InputLambdaProcessorDescriptionSchema,
      InputProcessingConfiguration: InputProcessingConfigurationSchema,
      InputProcessingConfigurationDescription: InputProcessingConfigurationDescriptionSchema,
      InvalidArgumentException: InvalidArgumentExceptionSchema,
      InvalidRequestException: InvalidRequestExceptionSchema,
      ResourceARN: ResourceARNSchema,
      ResourceInUseException: ResourceInUseExceptionSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
      RoleARN: RoleARNSchema,
    })
    .post(
      '/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInputProcessingConfiguration',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetKinesisanalytics20180523AddapplicationinputprocessingconfigurationModel.AddApplicationInputProcessingConfigurationHeaders,
        body: 'AddApplicationInputProcessingConfigurationRequest',
        response: {
          200: 'AddApplicationInputProcessingConfigurationResponse',
          480: 'ResourceNotFoundException',
          481: 'ResourceInUseException',
          482: 'InvalidArgumentException',
          483: 'ConcurrentModificationException',
          484: 'InvalidRequestException',
        },
        detail: {
          tags: [],
          description:
            'Adds an <a>InputProcessingConfiguration</a> to a SQL-based Kinesis Data Analytics application. An input processor pre-processes records on the input stream before the application\'s SQL code executes. Currently, the only input processor available is <a href="https://docs.aws.amazon.com/lambda/">Amazon Lambda</a>.',
          operationId: 'AddApplicationInputProcessingConfiguration',
        },
      },
    )
