import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterExceptionSchema,
  AccessDeniedExceptionSchema,
  InternalServerErrorSchema,
  ThrottlingExceptionSchema,
  ProvisionedThroughputExceededExceptionSchema,
  CreateFaceLivenessSessionResponseSchema,
  CreateFaceLivenessSessionRequestSchema,
} from '../components'

export const xAmzTargetRekognitionServiceCreateFaceLivenessSessionHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.CreateFaceLivenessSession',
  describeRoute({
    operationId: 'CreateFaceLivenessSession',
    description:
      '<p>This API operation initiates a Face Liveness session. It returns a <code>SessionId</code>, which you can use to start streaming Face Liveness video and get the results for a Face Liveness session. </p> <p>You can use the <code>OutputConfig</code> option in the Settings parameter to provide an Amazon S3 bucket location. The Amazon S3 bucket stores reference images and audit images. If no Amazon S3 bucket is defined, raw bytes are sent instead. </p> <p>You can use <code>AuditImagesLimit</code> to limit the number of audit images returned when <code>GetFaceLivenessSessionResults</code> is called. This number is between 0 and 4. By default, it is set to 0. The limit is best effort and based on the duration of the selfie-video. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateFaceLivenessSessionResponseSchema)),
          },
        },
      },
      '480': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ThrottlingException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ThrottlingExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ProvisionedThroughputExceededException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ProvisionedThroughputExceededExceptionSchema),
            ),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('RekognitionService.CreateFaceLivenessSession'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateFaceLivenessSessionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
