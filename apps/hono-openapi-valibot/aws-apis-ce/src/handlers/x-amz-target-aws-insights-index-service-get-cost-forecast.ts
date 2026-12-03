import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  LimitExceededExceptionSchema,
  DataUnavailableExceptionSchema,
  GetCostForecastResponseSchema,
  GetCostForecastRequestSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceGetCostForecastHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetCostForecast',
  describeRoute({
    operationId: 'GetCostForecast',
    description:
      'Retrieves a forecast for how much Amazon Web Services predicts that you will spend over the forecast time period that you select, based on your past costs. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetCostForecastResponseSchema) } },
      },
      '480': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '481': {
        description: 'DataUnavailableException',
        content: { 'application/json': { schema: resolver(DataUnavailableExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSInsightsIndexService.GetCostForecast'),
    }),
  ),
  validator('json', GetCostForecastRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
