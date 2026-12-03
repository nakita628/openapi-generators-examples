import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceInUseExceptionSchema,
  DeletePredictorBacktestExportJobRequestSchema,
} from '../components'

export const xAmzTargetAmazonForecastDeletePredictorBacktestExportJobHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DeletePredictorBacktestExportJob',
  describeRoute({
    operationId: 'DeletePredictorBacktestExportJob',
    description: 'Deletes a predictor backtest export job.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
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
      'x-amz-target': z.literal('AmazonForecast.DeletePredictorBacktestExportJob'),
    }),
  ),
  validator('json', DeletePredictorBacktestExportJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
