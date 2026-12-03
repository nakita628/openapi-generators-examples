import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonForecastRuntime.QueryWhatIfForecast'),
    }),
  ),
  validator('json', QueryWhatIfForecastRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
