import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
        content: { 'application/json': { schema: resolver(GetUsageForecastResponseSchema) } },
      },
      '480': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '481': {
        description: 'DataUnavailableException',
        content: { 'application/json': { schema: resolver(DataUnavailableExceptionSchema) } },
      },
      '482': {
        description: 'UnresolvableUsageUnitException',
        content: { 'application/json': { schema: resolver(UnresolvableUsageUnitExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSInsightsIndexService.GetUsageForecast'),
    }),
  ),
  validator('json', GetUsageForecastRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
