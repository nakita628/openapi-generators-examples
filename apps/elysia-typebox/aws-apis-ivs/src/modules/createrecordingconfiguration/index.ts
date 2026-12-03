import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  CreateRecordingConfigurationResponseSchema,
  DestinationConfigurationSchema,
  InternalServerExceptionSchema,
  PendingVerificationSchema,
  RecordingConfigurationSchema,
  RecordingConfigurationArnSchema,
  RecordingConfigurationNameSchema,
  RecordingConfigurationStateSchema,
  RecordingModeSchema,
  RecordingReconnectWindowSecondsSchema,
  S3DestinationBucketNameSchema,
  S3DestinationConfigurationSchema,
  ServiceQuotaExceededExceptionSchema,
  TagValueSchema,
  TagsSchema,
  TargetIntervalSecondsSchema,
  ThumbnailConfigurationSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { CreaterecordingconfigurationModel } from './model'

export const createrecordingconfiguration = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    CreateRecordingConfigurationResponse: CreateRecordingConfigurationResponseSchema,
    DestinationConfiguration: DestinationConfigurationSchema,
    InternalServerException: InternalServerExceptionSchema,
    PendingVerification: PendingVerificationSchema,
    RecordingConfiguration: RecordingConfigurationSchema,
    RecordingConfigurationArn: RecordingConfigurationArnSchema,
    RecordingConfigurationName: RecordingConfigurationNameSchema,
    RecordingConfigurationState: RecordingConfigurationStateSchema,
    RecordingMode: RecordingModeSchema,
    RecordingReconnectWindowSeconds: RecordingReconnectWindowSecondsSchema,
    S3DestinationBucketName: S3DestinationBucketNameSchema,
    S3DestinationConfiguration: S3DestinationConfigurationSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    TargetIntervalSeconds: TargetIntervalSecondsSchema,
    ThumbnailConfiguration: ThumbnailConfigurationSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/CreateRecordingConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CreaterecordingconfigurationModel.CreateRecordingConfigurationHeaders,
    body: CreaterecordingconfigurationModel.CreateRecordingConfigurationBody,
    response: {
      200: 'CreateRecordingConfigurationResponse',
      480: 'InternalServerException',
      481: 'AccessDeniedException',
      482: 'ValidationException',
      483: 'PendingVerification',
      484: 'ConflictException',
      485: 'ServiceQuotaExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new recording configuration, used to enable recording to Amazon S3.</p> <p> <b>Known issue:</b> In the us-east-1 region, if you use the Amazon Web Services CLI to create a recording configuration, it returns success even if the S3 bucket is in a different region. In this case, the <code>state</code> of the recording configuration is <code>CREATE_FAILED</code> (instead of <code>ACTIVE</code>). (In other regions, the CLI correctly returns failure if the bucket is in a different region.)</p> <p> <b>Workaround:</b> Ensure that your S3 bucket is in the same region as the recording configuration. If you create a recording configuration in a different region as your S3 bucket, delete that recording configuration and create a new one with an S3 bucket from the correct region.</p>',
      operationId: 'CreateRecordingConfiguration',
    },
  })
