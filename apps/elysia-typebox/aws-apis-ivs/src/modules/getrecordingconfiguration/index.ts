import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DestinationConfigurationSchema,
  GetRecordingConfigurationResponseSchema,
  InternalServerExceptionSchema,
  RecordingConfigurationSchema,
  RecordingConfigurationArnSchema,
  RecordingConfigurationNameSchema,
  RecordingConfigurationStateSchema,
  RecordingModeSchema,
  RecordingReconnectWindowSecondsSchema,
  ResourceNotFoundExceptionSchema,
  S3DestinationBucketNameSchema,
  S3DestinationConfigurationSchema,
  TagValueSchema,
  TagsSchema,
  TargetIntervalSecondsSchema,
  ThumbnailConfigurationSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { GetrecordingconfigurationModel } from './model'

export const getrecordingconfiguration = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DestinationConfiguration: DestinationConfigurationSchema,
    GetRecordingConfigurationResponse: GetRecordingConfigurationResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    RecordingConfiguration: RecordingConfigurationSchema,
    RecordingConfigurationArn: RecordingConfigurationArnSchema,
    RecordingConfigurationName: RecordingConfigurationNameSchema,
    RecordingConfigurationState: RecordingConfigurationStateSchema,
    RecordingMode: RecordingModeSchema,
    RecordingReconnectWindowSeconds: RecordingReconnectWindowSecondsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3DestinationBucketName: S3DestinationBucketNameSchema,
    S3DestinationConfiguration: S3DestinationConfigurationSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    TargetIntervalSeconds: TargetIntervalSecondsSchema,
    ThumbnailConfiguration: ThumbnailConfigurationSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/GetRecordingConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GetrecordingconfigurationModel.GetRecordingConfigurationHeaders,
    body: GetrecordingconfigurationModel.GetRecordingConfigurationBody,
    response: {
      200: 'GetRecordingConfigurationResponse',
      480: 'ResourceNotFoundException',
      481: 'InternalServerException',
      482: 'AccessDeniedException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Gets the recording configuration for the specified ARN.',
      operationId: 'GetRecordingConfiguration',
    },
  })
