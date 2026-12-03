import { Elysia } from 'elysia'
import {
  ApplicationNameSchema,
  ApplicationVersionIdSchema,
  CloudWatchLoggingOptionDescriptionSchema,
  CloudWatchLoggingOptionDescriptionsSchema,
  ConcurrentModificationExceptionSchema,
  ConditionalTokenSchema,
  DeleteApplicationCloudWatchLoggingOptionRequestSchema,
  DeleteApplicationCloudWatchLoggingOptionResponseSchema,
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
import { XAmzTargetKinesisanalytics20180523DeleteapplicationcloudwatchloggingoptionModel } from './model'

export const xAmzTargetKinesisanalytics20180523Deleteapplicationcloudwatchloggingoption =
  new Elysia()
    .model({
      ApplicationName: ApplicationNameSchema,
      ApplicationVersionId: ApplicationVersionIdSchema,
      CloudWatchLoggingOptionDescription: CloudWatchLoggingOptionDescriptionSchema,
      CloudWatchLoggingOptionDescriptions: CloudWatchLoggingOptionDescriptionsSchema,
      ConcurrentModificationException: ConcurrentModificationExceptionSchema,
      ConditionalToken: ConditionalTokenSchema,
      DeleteApplicationCloudWatchLoggingOptionRequest:
        DeleteApplicationCloudWatchLoggingOptionRequestSchema,
      DeleteApplicationCloudWatchLoggingOptionResponse:
        DeleteApplicationCloudWatchLoggingOptionResponseSchema,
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
      '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationCloudWatchLoggingOption',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetKinesisanalytics20180523DeleteapplicationcloudwatchloggingoptionModel.DeleteApplicationCloudWatchLoggingOptionHeaders,
        body: 'DeleteApplicationCloudWatchLoggingOptionRequest',
        response: {
          200: 'DeleteApplicationCloudWatchLoggingOptionResponse',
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
            'Deletes an Amazon CloudWatch log stream from an Kinesis Data Analytics application. ',
          operationId: 'DeleteApplicationCloudWatchLoggingOption',
        },
      },
    )
