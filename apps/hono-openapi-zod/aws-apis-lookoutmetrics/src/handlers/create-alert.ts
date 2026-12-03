import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  TooManyRequestsExceptionSchema,
  InternalServerExceptionSchema,
  ConflictExceptionSchema,
  CreateAlertResponseSchema,
  SNSConfigurationSchema,
  LambdaConfigurationSchema,
  TagValueSchema,
  MetricNameListSchema,
  DimensionFilterListSchema,
  ServiceQuotaExceededExceptionSchema,
} from '../components'

export const createAlertHandler = new Hono().post(
  '/CreateAlert',
  describeRoute({
    operationId: 'CreateAlert',
    description: 'Creates an alert for an anomaly detector.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateAlertResponseSchema) } },
      },
      '480': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '482': {
        description: 'ServiceQuotaExceededException',
        content: { 'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) } },
      },
      '483': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '484': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '485': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '486': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      AlertName: z
        .string()
        .regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
        .min(1)
        .max(63)
        .meta({ description: 'The name of the alert.' }),
      AlertSensitivityThreshold: z
        .int()
        .min(0)
        .max(100)
        .meta({
          description: 'An integer from 0 to 100 specifying the alert sensitivity threshold.',
        })
        .exactOptional(),
      AlertDescription: z
        .string()
        .regex(/.*\S.*/)
        .max(256)
        .meta({ description: 'A description of the alert.' })
        .exactOptional(),
      AnomalyDetectorArn: z
        .string()
        .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .max(256)
        .meta({ description: 'The ARN of the detector to which the alert is attached.' }),
      Action: z
        .object({
          SNSConfiguration: z
            .intersection(
              SNSConfigurationSchema,
              z.any().meta({ description: 'A configuration for an Amazon SNS channel.' }),
            )
            .exactOptional(),
          LambdaConfiguration: z
            .intersection(
              LambdaConfigurationSchema,
              z.any().meta({ description: 'A configuration for an AWS Lambda channel.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'A configuration that specifies the action to perform when anomalies are detected.',
        }),
      Tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the alert.',
        })
        .exactOptional(),
      AlertFilters: z
        .object({
          MetricList: z
            .intersection(
              MetricNameListSchema,
              z
                .any()
                .meta({ description: 'The list of measures that you want to get alerts for.' }),
            )
            .exactOptional(),
          DimensionFilterList: z
            .intersection(
              DimensionFilterListSchema,
              z
                .any()
                .meta({
                  description:
                    'The list of DimensionFilter objects that are used for dimension-based filtering.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The configuration of the alert filters.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
