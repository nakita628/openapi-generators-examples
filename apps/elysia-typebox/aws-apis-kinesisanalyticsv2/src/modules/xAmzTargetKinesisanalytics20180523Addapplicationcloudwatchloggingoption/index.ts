import { Elysia } from 'elysia'
import {
  AddApplicationCloudWatchLoggingOptionRequestSchema,
  AddApplicationCloudWatchLoggingOptionResponseSchema,
  ApplicationNameSchema,
  ApplicationVersionIdSchema,
  CloudWatchLoggingOptionSchema,
  CloudWatchLoggingOptionDescriptionSchema,
  CloudWatchLoggingOptionDescriptionsSchema,
  ConcurrentModificationExceptionSchema,
  ConditionalTokenSchema,
  IdSchema,
  InvalidApplicationConfigurationExceptionSchema,
  InvalidArgumentExceptionSchema,
  InvalidRequestExceptionSchema,
  LogStreamARNSchema,
  ResourceARNSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RoleARNSchema,
} from '../../components/schemas'
import { XAmzTargetKinesisanalytics20180523AddapplicationcloudwatchloggingoptionModel } from './model'

export const xAmzTargetKinesisanalytics20180523Addapplicationcloudwatchloggingoption = new Elysia()
  .model({
    AddApplicationCloudWatchLoggingOptionRequest:
      AddApplicationCloudWatchLoggingOptionRequestSchema,
    AddApplicationCloudWatchLoggingOptionResponse:
      AddApplicationCloudWatchLoggingOptionResponseSchema,
    ApplicationName: ApplicationNameSchema,
    ApplicationVersionId: ApplicationVersionIdSchema,
    CloudWatchLoggingOption: CloudWatchLoggingOptionSchema,
    CloudWatchLoggingOptionDescription: CloudWatchLoggingOptionDescriptionSchema,
    CloudWatchLoggingOptionDescriptions: CloudWatchLoggingOptionDescriptionsSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    ConditionalToken: ConditionalTokenSchema,
    Id: IdSchema,
    InvalidApplicationConfigurationException: InvalidApplicationConfigurationExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LogStreamARN: LogStreamARNSchema,
    ResourceARN: ResourceARNSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleARN: RoleARNSchema,
  })
  .post(
    '/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationCloudWatchLoggingOption',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetKinesisanalytics20180523AddapplicationcloudwatchloggingoptionModel.AddApplicationCloudWatchLoggingOptionHeaders,
      body: 'AddApplicationCloudWatchLoggingOptionRequest',
      response: {
        200: 'AddApplicationCloudWatchLoggingOptionResponse',
        480: 'ResourceNotFoundException',
        481: 'ResourceInUseException',
        482: 'InvalidArgumentException',
        483: 'ConcurrentModificationException',
        484: 'InvalidRequestException',
        485: 'InvalidApplicationConfigurationException',
      },
      detail: {
        tags: [],
        description:
          'Adds an Amazon CloudWatch log stream to monitor application configuration errors.',
        operationId: 'AddApplicationCloudWatchLoggingOption',
      },
    },
  )
