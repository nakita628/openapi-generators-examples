import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSInsightsIndexService.GetCostForecast'",
    }),
  ),
  validator('json', GetCostForecastRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
