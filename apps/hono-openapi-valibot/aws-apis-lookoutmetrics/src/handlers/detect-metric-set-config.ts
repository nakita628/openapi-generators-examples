import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  TooManyRequestsExceptionSchema,
  InternalServerExceptionSchema,
  DetectMetricSetConfigResponseSchema,
  AutoDetectionS3SourceConfigSchema,
} from '../components'

export const detectMetricSetConfigHandler = new Hono().post(
  '/DetectMetricSetConfig',
  describeRoute({
    operationId: 'DetectMetricSetConfig',
    description: "Detects an Amazon S3 dataset's file format, interval, and offset.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DetectMetricSetConfigResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '483': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '484': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      AnomalyDetectorArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
        v.description('An anomaly detector ARN.'),
      ),
      AutoDetectionMetricSource: v.pipe(
        v.partial(
          v.object({
            S3SourceConfig: v.intersect([
              AutoDetectionS3SourceConfigSchema,
              v.pipe(v.any(), v.description("The source's source config.")),
            ]),
          }),
        ),
        v.description('An auto detection metric source.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
