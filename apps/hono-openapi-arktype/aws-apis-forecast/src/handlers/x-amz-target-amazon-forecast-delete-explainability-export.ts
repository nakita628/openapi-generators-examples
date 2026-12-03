import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceInUseExceptionSchema,
  DeleteExplainabilityExportRequestSchema,
} from '../components'

export const xAmzTargetAmazonForecastDeleteExplainabilityExportHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DeleteExplainabilityExport',
  describeRoute({
    operationId: 'DeleteExplainabilityExport',
    description: 'Deletes an Explainability export.',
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.DeleteExplainabilityExport'",
    }),
  ),
  validator('json', DeleteExplainabilityExportRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
