import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AuditImagesLimitSchema,
  ClientRequestTokenSchema,
  CreateFaceLivenessSessionRequestSchema,
  CreateFaceLivenessSessionRequestSettingsSchema,
  CreateFaceLivenessSessionResponseSchema,
  InternalServerErrorSchema,
  InvalidParameterExceptionSchema,
  KmsKeyIdSchema,
  LivenessOutputConfigSchema,
  LivenessS3KeyPrefixSchema,
  LivenessSessionIdSchema,
  ProvisionedThroughputExceededExceptionSchema,
  S3BucketSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRekognitionserviceCreatefacelivenesssessionModel } from './model'

export const xAmzTargetRekognitionserviceCreatefacelivenesssession = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AuditImagesLimit: AuditImagesLimitSchema,
    ClientRequestToken: ClientRequestTokenSchema,
    CreateFaceLivenessSessionRequest: CreateFaceLivenessSessionRequestSchema,
    CreateFaceLivenessSessionRequestSettings: CreateFaceLivenessSessionRequestSettingsSchema,
    CreateFaceLivenessSessionResponse: CreateFaceLivenessSessionResponseSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    KmsKeyId: KmsKeyIdSchema,
    LivenessOutputConfig: LivenessOutputConfigSchema,
    LivenessS3KeyPrefix: LivenessS3KeyPrefixSchema,
    LivenessSessionId: LivenessSessionIdSchema,
    ProvisionedThroughputExceededException: ProvisionedThroughputExceededExceptionSchema,
    S3Bucket: S3BucketSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=RekognitionService.CreateFaceLivenessSession', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetRekognitionserviceCreatefacelivenesssessionModel.CreateFaceLivenessSessionHeaders,
    body: 'CreateFaceLivenessSessionRequest',
    response: {
      200: 'CreateFaceLivenessSessionResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerError',
      482: 'InvalidParameterException',
      483: 'ThrottlingException',
      484: 'ProvisionedThroughputExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>This API operation initiates a Face Liveness session. It returns a <code>SessionId</code>, which you can use to start streaming Face Liveness video and get the results for a Face Liveness session. </p> <p>You can use the <code>OutputConfig</code> option in the Settings parameter to provide an Amazon S3 bucket location. The Amazon S3 bucket stores reference images and audit images. If no Amazon S3 bucket is defined, raw bytes are sent instead. </p> <p>You can use <code>AuditImagesLimit</code> to limit the number of audit images returned when <code>GetFaceLivenessSessionResults</code> is called. This number is between 0 and 4. By default, it is set to 0. The limit is best effort and based on the duration of the selfie-video. </p>',
      operationId: 'CreateFaceLivenessSession',
    },
  })
