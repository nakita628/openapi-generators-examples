import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  LimitExceededExceptionSchema,
  DataUnavailableExceptionSchema,
  GetUsageForecastResponseSchema,
  GetUsageForecastRequestSchema,
  UnresolvableUsageUnitExceptionSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceGetUsageForecastHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetUsageForecast',
  describeRoute({
    operationId: 'GetUsageForecast',
    description:
      'Retrieves a forecast for how much Amazon Web Services predicts that you will use over the forecast time period that you select, based on your past usage. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetUsageForecastResponseSchema)),
          },
        },
      },
      '480': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'DataUnavailableException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DataUnavailableExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'UnresolvableUsageUnitException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnresolvableUsageUnitExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSInsightsIndexService.GetUsageForecast'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetUsageForecastRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
