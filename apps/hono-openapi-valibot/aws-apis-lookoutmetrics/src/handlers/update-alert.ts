import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  TooManyRequestsExceptionSchema,
  InternalServerExceptionSchema,
  SNSConfigurationSchema,
  LambdaConfigurationSchema,
  MetricNameListSchema,
  DimensionFilterListSchema,
  UpdateAlertResponseSchema,
} from '../components'

export const updateAlertHandler = new Hono().post(
  '/UpdateAlert',
  describeRoute({
    operationId: 'UpdateAlert',
    description: 'Make changes to an existing alert.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateAlertResponseSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      AlertArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
        v.description('The ARN of the alert to update.'),
      ),
      AlertDescription: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.maxCodePoints(256)),
          v.description('A description of the alert.'),
        ),
      ),
      AlertSensitivityThreshold: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
          v.description('An integer from 0 to 100 specifying the alert sensitivity threshold.'),
        ),
      ),
      Action: v.optional(
        v.pipe(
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
