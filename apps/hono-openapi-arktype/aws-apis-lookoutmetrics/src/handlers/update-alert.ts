import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  validator(
    'json',
    type({
      AlertArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ARN of the alert to update.'),
      'AlertDescription?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A description of the alert.'),
      'AlertSensitivityThreshold?': type('number.integer >= 0 & number.integer <= 100').describe(
        'An integer from 0 to 100 specifying the alert sensitivity threshold.',
      ),
      'Action?': type({
        'SNSConfiguration?': type(SNSConfigurationSchema).and(
          type('unknown').describe('A configuration for an Amazon SNS channel.'),
        ),
        'LambdaConfiguration?': type(LambdaConfigurationSchema).and(
          type('unknown').describe('A configuration for an AWS Lambda channel.'),
        ),
      }).describe(
        'A configuration that specifies the action to perform when anomalies are detected.',
      ),
      'AlertFilters?': type({
        'MetricList?': type(MetricNameListSchema).and(
          type('unknown').describe('The list of measures that you want to get alerts for.'),
        ),
        'DimensionFilterList?': type(DimensionFilterListSchema).and(
          type('unknown').describe(
            'The list of DimensionFilter objects that are used for dimension-based filtering.',
          ),
        ),
      }).describe('The configuration of the alert filters.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
