import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  ResourceInUseExceptionSchema,
  InvalidInputExceptionSchema,
  LimitExceededExceptionSchema,
  InvalidNextTokenExceptionSchema,
  QueryWhatIfForecastResponseSchema,
  QueryWhatIfForecastRequestSchema,
} from '../components'

export const xAmzTargetAmazonForecastRuntimeQueryWhatIfForecastHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecastRuntime.QueryWhatIfForecast',
  describeRoute({
    operationId: 'QueryWhatIfForecast',
    description: 'Retrieves a what-if forecast.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(QueryWhatIfForecastResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
      '482': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '483': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '484': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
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
      'x-amz-target': z.literal('AmazonForecastRuntime.QueryWhatIfForecast'),
    }),
  ),
  validator('json', QueryWhatIfForecastRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
