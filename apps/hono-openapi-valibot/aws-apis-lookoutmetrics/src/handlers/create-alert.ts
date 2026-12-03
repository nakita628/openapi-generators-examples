import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      AlertName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/),
          v.minCodePoints(1),
          v.maxCodePoints(63),
        ),
        v.description('The name of the alert.'),
      ),
      AlertSensitivityThreshold: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
          v.description('An integer from 0 to 100 specifying the alert sensitivity threshold.'),
        ),
      ),
      AlertDescription: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.maxCodePoints(256)),
          v.description('A description of the alert.'),
        ),
      ),
      AnomalyDetectorArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
        v.description('The ARN of the detector to which the alert is attached.'),
      ),
      Action: v.pipe(
        v.partial(
          v.object({
            SNSConfiguration: v.intersect([
              SNSConfigurationSchema,
              v.pipe(v.any(), v.description('A configuration for an Amazon SNS channel.')),
            ]),
            LambdaConfiguration: v.intersect([
              LambdaConfigurationSchema,
              v.pipe(v.any(), v.description('A configuration for an AWS Lambda channel.')),
            ]),
          }),
        ),
        v.description(
          'A configuration that specifies the action to perform when anomalies are detected.',
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the alert.',
          ),
        ),
      ),
      AlertFilters: v.optional(
        v.pipe(
          v.partial(
            v.object({
              MetricList: v.intersect([
                MetricNameListSchema,
                v.pipe(
                  v.any(),
                  v.description('The list of measures that you want to get alerts for.'),
                ),
              ]),
              DimensionFilterList: v.intersect([
                DimensionFilterListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The list of DimensionFilter objects that are used for dimension-based filtering.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The configuration of the alert filters.'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
