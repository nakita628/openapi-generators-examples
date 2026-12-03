import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  TooManyRequestsExceptionSchema,
  InternalServerExceptionSchema,
  UUIDSchema,
  TimeSeriesIdSchema,
  PutFeedbackResponseSchema,
  BooleanSchema,
} from '../components'

export const putFeedbackHandler = new Hono().post(
  '/PutFeedback',
  describeRoute({
    operationId: 'PutFeedback',
    description: 'Add feedback for an anomalous metric.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutFeedbackResponseSchema) } },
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
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
        .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
      AnomalyGroupTimeSeriesFeedback: z
        .object({
          AnomalyGroupId: z
            .intersection(UUIDSchema, z.any().meta({ description: 'The ID of the anomaly group.' }))
            .exactOptional(),
          TimeSeriesId: z
            .intersection(
              TimeSeriesIdSchema,
              z.any().meta({ description: 'The ID of the metric.' }),
            )
            .exactOptional(),
          IsAnomaly: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({ description: 'Feedback on whether the metric is a legitimate anomaly.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Feedback for an anomalous metric.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
