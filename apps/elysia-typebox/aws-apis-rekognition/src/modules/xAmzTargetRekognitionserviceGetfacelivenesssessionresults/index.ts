import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AuditImageSchema,
  AuditImagesSchema,
  BoundingBoxSchema,
  FloatSchema,
  GetFaceLivenessSessionResultsRequestSchema,
  GetFaceLivenessSessionResultsResponseSchema,
  InternalServerErrorSchema,
  InvalidParameterExceptionSchema,
  LivenessImageBlobSchema,
  LivenessSessionIdSchema,
  LivenessSessionStatusSchema,
  PercentSchema,
  ProvisionedThroughputExceededExceptionSchema,
  S3BucketSchema,
  S3ObjectSchema,
  S3ObjectNameSchema,
  S3ObjectVersionSchema,
  SessionNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRekognitionserviceGetfacelivenesssessionresultsModel } from './model'

export const xAmzTargetRekognitionserviceGetfacelivenesssessionresults = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AuditImage: AuditImageSchema,
    AuditImages: AuditImagesSchema,
    BoundingBox: BoundingBoxSchema,
    Float: FloatSchema,
    GetFaceLivenessSessionResultsRequest: GetFaceLivenessSessionResultsRequestSchema,
    GetFaceLivenessSessionResultsResponse: GetFaceLivenessSessionResultsResponseSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LivenessImageBlob: LivenessImageBlobSchema,
    LivenessSessionId: LivenessSessionIdSchema,
    LivenessSessionStatus: LivenessSessionStatusSchema,
    Percent: PercentSchema,
    ProvisionedThroughputExceededException: ProvisionedThroughputExceededExceptionSchema,
    S3Bucket: S3BucketSchema,
    S3Object: S3ObjectSchema,
    S3ObjectName: S3ObjectNameSchema,
    S3ObjectVersion: S3ObjectVersionSchema,
    SessionNotFoundException: SessionNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=RekognitionService.GetFaceLivenessSessionResults',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetRekognitionserviceGetfacelivenesssessionresultsModel.GetFaceLivenessSessionResultsHeaders,
      body: 'GetFaceLivenessSessionResultsRequest',
      response: {
        200: 'GetFaceLivenessSessionResultsResponse',
        480: 'AccessDeniedException',
        481: 'InternalServerError',
        482: 'InvalidParameterException',
        483: 'SessionNotFoundException',
        484: 'ThrottlingException',
        485: 'ProvisionedThroughputExceededException',
      },
      detail: {
        tags: [],
        description:
          '<p>Retrieves the results of a specific Face Liveness session. It requires the <code>sessionId</code> as input, which was created using <code>CreateFaceLivenessSession</code>. Returns the corresponding Face Liveness confidence score, a reference image that includes a face bounding box, and audit images that also contain face bounding boxes. The Face Liveness confidence score ranges from 0 to 100. </p> <p>The number of audit images returned by <code>GetFaceLivenessSessionResults</code> is defined by the <code>AuditImagesLimit</code> paramater when calling <code>CreateFaceLivenessSession</code>. Reference images are always returned when possible.</p>',
        operationId: 'GetFaceLivenessSessionResults',
      },
    },
  )
