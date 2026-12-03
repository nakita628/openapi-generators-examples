import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      AnomalyDetectorArn: z
        .string()
        .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .max(256)
        .meta({ description: 'An anomaly detector ARN.' }),
      AutoDetectionMetricSource: z
        .object({
          S3SourceConfig: z
            .intersection(
              AutoDetectionS3SourceConfigSchema,
              z.any().meta({ description: "The source's source config." }),
            )
            .exactOptional(),
        })
        .meta({ description: 'An auto detection metric source.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
